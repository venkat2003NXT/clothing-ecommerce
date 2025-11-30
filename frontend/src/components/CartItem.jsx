import React from 'react';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="d-flex align-items-center py-2 border-bottom">
      <img
        src={item.image || item.imageUrl || 'https://picsum.photos/seed/p/80/80'}
        alt={item.name}
        style={{ width: 80, height: 80, objectFit: 'cover' }}
      />
      <div className="ms-3 flex-grow-1">
        <h6 className="mb-1">{item.name}</h6>
        <div>Size: {item.size}</div>
        <div>Price: ₹{item.price}</div>
      </div>
      <div className="d-flex align-items-center">
        <input
          type="number"
          className="form-control form-control-sm me-2"
          style={{ width: 80 }}
          min="1"
          value={item.qty}
          onChange={(e) => onUpdate(item, Number(e.target.value))}
        />
        <button className="btn btn-sm btn-danger" onClick={() => onRemove(item)}>
          Remove
        </button>
      </div>
    </div>
  );
}
