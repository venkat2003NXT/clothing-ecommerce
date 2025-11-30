import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { useNavigate } from 'react-router-dom';

export default function Cart(){
  const { cart, updateQty, removeItem, loadCart } = useCart();
  const navigate = useNavigate();

  useEffect(()=>{ loadCart(); }, []); // load on mount

  const onUpdate = (item, qty) => {
    // backend cart items have _id, guest items have product id
    const id = item._id ? item._id : item.product;
    updateQty(id, qty);
  };

  const onRemove = (item) => {
    const id = item._id ? item._id : item.product;
    removeItem(id);
  };

  const total = (cart.items || []).reduce((s,i) => s + (i.price * i.qty), 0);

  return (
    <div className="container container-max">
      <h3>Your Cart</h3>

      {(cart.items || []).length === 0 ? (
        <div className="alert alert-info">Your cart is empty.</div>
      ) : (
        <>
          {(cart.items || []).map((it) => (
            <CartItem key={it._id ? it._id : `${it.product}_${it.size}`} item={it} onUpdate={onUpdate} onRemove={onRemove} />
          ))}

          <div className="d-flex justify-content-end align-items-center mt-3">
            <h4 className="me-3">Total: ₹{total}</h4>
            <button className="btn btn-success" onClick={()=>navigate('/checkout')}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
