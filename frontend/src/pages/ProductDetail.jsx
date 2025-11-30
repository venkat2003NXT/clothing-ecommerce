import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error('load product error', err);
        toast.error('Failed to load product');
      }
    };
    load();
  }, [id]);

  const handleAdd = async () => {
    if (!size) return toast.error('Please select a size');
    try {
      await addToCart({ productId: product._id, name: product.name, size, qty, price: product.price });
      navigate('/cart');
    } catch (err) {
      toast.error('Could not add to cart');
    }
  };

  if (!product) return <div className="container container-max">Loading...</div>;

  return (
    <div className="container container-max">
      <div className="row">
        <div className="col-md-6">
          <img src={product.image} alt={product.name} className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <h4>₹{product.price}</h4>

          <div className="mb-3">
            <label className="form-label">Size</label>
            <select className="form-select w-50" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Select size</option>
              {product.sizes && product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="mb-3 d-flex align-items-center gap-2">
            <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value) || 1)} className="form-control" style={{ width: 100 }} />
            <button className="btn btn-primary" onClick={handleAdd}>Add to Cart</button>
            <button className="btn btn-outline-secondary" onClick={() => navigate('/products')}>Back to Products</button>
          </div>

          <div>
            <strong>Category:</strong> {product.category}
          </div>
          <div>
            <strong>Stock:</strong> {typeof product.stock === 'number' ? product.stock : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}
