import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function OrderSuccess(){
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(()=>{
    const load = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error('Load order error', err);
      }
    };
    load();
  }, [id]);

  if (!order) return <div className="container container-max">Loading order...</div>;

  return (
    <div className="container container-max">
      <h3>Order Confirmation</h3>
      <p><strong>Order ID:</strong> {order._id}</p>
      <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>

      <h5>Items</h5>
      <ul className="list-group mb-3">
        {order.items.map(i => (
          <li key={i.product} className="list-group-item d-flex justify-content-between">
            <div>
              <div className="fw-bold">{i.name}</div>
              <div>Size: {i.size} • Qty: {i.qty}</div>
            </div>
            <div>₹{i.price * i.qty}</div>
          </li>
        ))}
      </ul>

      <h4>Total: ₹{order.totalPrice}</h4>
      <p>Thank you for your order! A confirmation email has been sent (if email is configured).</p>
    </div>
  );
}
