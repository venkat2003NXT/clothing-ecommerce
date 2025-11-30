import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        style={{ height: 180, objectFit: 'cover' }}
        alt={product.name}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.name}</h6>
        <p className="card-text text-truncate">{product.description}</p>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong>₹{product.price}</strong>
          <Link className="btn btn-sm btn-primary" to={`/product/${product._id}`}>
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
