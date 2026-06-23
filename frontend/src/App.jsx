import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import DishCard from './components/DishCard.jsx';
import './App.css';

const SOCKET_URL = 'http://localhost:4000';

export default function App() {
  const [dishes, setDishes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    fetchDishes();

    socketRef.current = io(SOCKET_URL);

    socketRef.current.on('dish:updated', (updatedDish) => {
      setDishes((prev) =>
        prev.map((d) => (d.dishId === updatedDish.dishId ? updatedDish : d))
      );
      showToast(`"${updatedDish.dishName}" is now ${updatedDish.isPublished ? 'published' : 'unpublished'}`);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  async function fetchDishes() {
    try {
      const res = await fetch('/api/dishes');
      const data = await res.json();
      setDishes(data);
    } catch (err) {
      console.error('Failed to fetch dishes:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(dishId) {
    const res = await fetch(`/api/dishes/${dishId}/toggle`, { method: 'PATCH' });
    if (!res.ok) return;
    // Socket.io will broadcast dish:updated — no need to update state here manually
  }

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  const filtered = dishes.filter((d) => {
    if (filter === 'published') return d.isPublished;
    if (filter === 'unpublished') return !d.isPublished;
    return true;
  });

  const publishedCount = dishes.filter((d) => d.isPublished).length;
  const unpublishedCount = dishes.filter((d) => !d.isPublished).length;

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🍽️</span>
            <span className="logo-text">DishCloud</span>
          </div>
          <p className="header-sub">Manage your dish catalog in real-time</p>
        </div>
      </header>

      <main className="main">
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-number">{dishes.length}</span>
            <span className="stat-label">Total Dishes</span>
          </div>
          <div className="stat-card stat-green">
            <span className="stat-number">{publishedCount}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-card stat-red">
            <span className="stat-number">{unpublishedCount}</span>
            <span className="stat-label">Unpublished</span>
          </div>
        </div>

        <div className="filter-row">
          {['all', 'published', 'unpublished'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'filter-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading dishes…</div>
        ) : filtered.length === 0 ? (
          <div className="empty">No dishes in this category.</div>
        ) : (
          <div className="grid">
            {filtered.map((dish) => (
              <DishCard key={dish.dishId} dish={dish} onToggle={handleToggle} />
            ))}
          </div>
        )}
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
