import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Checkout(){
  const { cart, loadCart } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  useEffect(()=>{ loadCart(); }, []); // load cart on mount

  const placeOrder = async () => {
    try {
      setPlacing(true);
      // sending empty body instructs server to use user's cart
      const res = await api.post('/orders', {});
      toast.success('Order placed');
      const orderId = res.data.order._id;
      navigate(`/order/${orderId}`);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Order failed';
      toast.error(msg);
    } finally {
      setPlacing(false);
    }
  };

  const total = (cart.items || []).reduce((s,i) => s + (i.price * i.qty), 0);

  return (
    <div className="container container-max">
      <h3>Checkout</h3>

      {(cart.items || []).length === 0 ? (
        <div className="alert alert-info">Your cart is empty.</div>
      ) : (
        <>
          <div className="list-group mb-3">
            {(cart.items || []).map(it => (
              <div key={it._id ? it._id : `${it.product}_${it.size}`} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div className="fw-bold">{it.name}</div>
                  <div>Size: {it.size} • Qty: {it.qty}</div>
                </div>
                <div>₹{it.price * it.qty}</div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-end align-items-center">
            <h4 className="me-3">Total: ₹{total}</h4>
            <button className="btn btn-primary" onClick={placeOrder} disabled={placing}>
              {placing ? 'Placing...' : 'Place Order'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
