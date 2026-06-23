const express = require('express');
const router = express.Router();
const db = require('../db/database');

// GET /api/dishes — fetch all dishes
router.get('/', (req, res) => {
  const dishes = db.prepare('SELECT * FROM dishes ORDER BY dishId').all();
  const normalized = dishes.map((d) => ({
    ...d,
    isPublished: d.isPublished === 1,
  }));
  res.json(normalized);
});

// PATCH /api/dishes/:id/toggle — toggle isPublished
router.patch('/:id/toggle', (req, res) => {
  const { id } = req.params;
  const dish = db.prepare('SELECT * FROM dishes WHERE dishId = ?').get(id);

  if (!dish) {
    return res.status(404).json({ error: 'Dish not found' });
  }

  const newStatus = dish.isPublished === 1 ? 0 : 1;
  db.prepare('UPDATE dishes SET isPublished = ? WHERE dishId = ?').run(newStatus, id);

  const updated = db.prepare('SELECT * FROM dishes WHERE dishId = ?').get(id);
  const result = { ...updated, isPublished: updated.isPublished === 1 };

  // Emit real-time event via Socket.io (io attached in server.js)
  const io = req.app.get('io');
  if (io) {
    io.emit('dish:updated', result);
  }

  res.json(result);
});

module.exports = router;
