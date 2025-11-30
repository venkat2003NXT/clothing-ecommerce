import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';

const CartContext = createContext();
export let mergeGuestCartIfAny = null;

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const LOCAL_KEY = 'guest_cart_v1';

  // load cart: if logged in request from API, else from localStorage
  const loadCart = async () => {
    if (user) {
      try {
        const res = await api.get('/cart');
        setCart(res.data);
      } catch (err) {
        console.error('Load cart error', err);
        setCart({ items: [] });
      }
    } else {
      const raw = localStorage.getItem(LOCAL_KEY);
      setCart(raw ? JSON.parse(raw) : { items: [] });
    }
  };

  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // helper: save guest cart to localStorage
  const saveGuestCart = (cartObj) => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(cartObj));
    setCart(cartObj);
  };

  const addToCart = async ({ productId, name, size, qty = 1, price }) => {
    if (user) {
      // call backend add
      try {
        const res = await api.post('/cart/add', { productId, size, qty });
        setCart(res.data);
        toast.success('Added to cart');
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Add to cart failed');
      }
    } else {
      // localStorage
      const current = cart?.items ? [...cart.items] : [];
      const idx = current.findIndex((i) => i.product === productId && i.size === size);
      if (idx > -1) {
        current[idx].qty += Number(qty);
      } else {
        current.push({ product: productId, name, size, qty: Number(qty), price });
      }
      const newCart = { items: current };
      saveGuestCart(newCart);
      toast.success('Added to cart (guest)');
    }
  };

  const updateQty = async (itemId, qty) => {
    if (user) {
      try {
        const res = await api.put('/cart/update', { itemId, qty });
        setCart(res.data);
      } catch (err) {
        toast.error('Update failed');
      }
    } else {
      const current = cart?.items ? [...cart.items] : [];
      const idx = current.findIndex((i) => i._id === itemId || i.product === itemId);
      if (idx > -1) {
        if (qty <= 0) current.splice(idx, 1);
        else current[idx].qty = Number(qty);
        saveGuestCart({ items: current });
      }
    }
  };

  const removeItem = async (itemId) => {
    if (user) {
      try {
        const res = await api.delete(`/cart/remove/${itemId}`);
        setCart(res.data);
      } catch (err) {
        toast.error('Remove failed');
      }
    } else {
      const current = cart?.items ? [...cart.items] : [];
      const idx = current.findIndex((i) => i._id === itemId || i.product === itemId);
      if (idx > -1) {
        current.splice(idx, 1);
        saveGuestCart({ items: current });
      }
    }
  };

  // Merge function: send guest items to backend /cart/merge
  const merge = async () => {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return;
    const guest = JSON.parse(raw);
    if (!Array.isArray(guest.items) || guest.items.length === 0) {
      localStorage.removeItem(LOCAL_KEY);
      return;
    }
    try {
      await api.post('/cart/merge', { items: guest.items });
      // clear local guest cart
      localStorage.removeItem(LOCAL_KEY);
      // reload server cart
      const res = await api.get('/cart');
      setCart(res.data);
      toast.success('Guest cart merged');
    } catch (err) {
      console.error('mergeGuestCart error', err);
    }
  };

  // expose merge function as named export (for AuthContext lazy import)
  mergeGuestCartIfAny = merge;

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, loadCart, mergeGuestCartIfAny: merge }}>
      {children}
    </CartContext.Provider>
  );
};
