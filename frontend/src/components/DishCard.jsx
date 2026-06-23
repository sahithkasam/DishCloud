import React, { useState } from 'react';

export default function DishCard({ dish, onToggle }) {
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  async function handleToggle() {
    setLoading(true);
    await onToggle(dish.dishId);
    setLoading(false);
  }

  return (
    <div className={`dish-card ${dish.isPublished ? 'published' : 'unpublished'}`}>
      <div className="dish-image-wrap">
        {imgError ? (
          <div className="dish-image-placeholder">🍽️</div>
        ) : (
          <img
            src={dish.imageUrl}
            alt={dish.dishName}
            className="dish-image"
            onError={() => setImgError(true)}
          />
        )}
        <span className={`status-badge ${dish.isPublished ? 'badge-published' : 'badge-unpublished'}`}>
          {dish.isPublished ? 'Published' : 'Unpublished'}
        </span>
      </div>

      <div className="dish-body">
        <p className="dish-id">#{dish.dishId}</p>
        <h2 className="dish-name">{dish.dishName}</h2>

        <button
          className={`toggle-btn ${dish.isPublished ? 'btn-unpublish' : 'btn-publish'}`}
          onClick={handleToggle}
          disabled={loading}
        >
          {loading
            ? 'Updating…'
            : dish.isPublished
            ? 'Unpublish'
            : 'Publish'}
        </button>
      </div>
    </div>
  );
}
