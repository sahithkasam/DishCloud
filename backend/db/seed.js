const db = require('./database');

const dishes = [
  {
    dishName: "Margherita Pizza",
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Butter Chicken",
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Spaghetti Carbonara",
    imageUrl: "https://images.unsplash.com/photo-1600803907087-f56d462fd26b?w=500&auto=format",
    isPublished: false
  },
  {
    dishName: "Sushi Platter",
    imageUrl: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Classic Cheeseburger",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Caesar Salad",
    imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&auto=format",
    isPublished: false
  },
  {
    dishName: "Chicken Tacos",
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Pad Thai",
    imageUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&auto=format",
    isPublished: true
  },
  {
    dishName: "Beef Steak",
    imageUrl: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=500&auto=format",
    isPublished: false
  },
  {
    dishName: "Chocolate Lava Cake",
    imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format",
    isPublished: true
  }
];

const count = db.prepare('SELECT COUNT(*) as cnt FROM dishes').get();
if (count.cnt === 0) {
  const insert = db.prepare(
    'INSERT INTO dishes (dishName, imageUrl, isPublished) VALUES (?, ?, ?)'
  );
  const insertMany = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row.dishName, row.imageUrl, row.isPublished ? 1 : 0);
    }
  });
  insertMany(dishes);
  console.log(`Seeded ${dishes.length} dishes.`);
} else {
  console.log(`Database already has ${count.cnt} dishes, skipping seed.`);
}
