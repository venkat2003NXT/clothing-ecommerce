const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper: ensure cart exists
const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
    await cart.save();
  }
  return cart;
};

// Add to cart (logged-in)
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const { productId, size, qty = 1 } = req.body;
    if (!productId || !size) return res.status(400).json({ message: 'productId and size required' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const cart = await getOrCreateCart(userId);

    const existingIndex = cart.items.findIndex(
      (i) => i.product.toString() === productId && i.size === size
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].qty += Number(qty);
    } else {
      cart.items.push({
        product: product._id,
        name: product.name,
        size,
        qty: Number(qty),
        price: product.price,
      });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const { itemId, qty } = req.body;
    if (!itemId || typeof qty === 'undefined') return res.status(400).json({ message: 'itemId and qty required' });

    const cart = await getOrCreateCart(userId);
    const idx = cart.items.findIndex((i) => i._id.toString() === itemId);
    if (idx === -1) return res.status(404).json({ message: 'Cart item not found' });

    if (Number(qty) <= 0) {
      cart.items.splice(idx, 1);
    } else {
      cart.items[idx].qty = Number(qty);
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const { itemId } = req.params;
    const cart = await getOrCreateCart(userId);
    const idx = cart.items.findIndex((i) => i._id.toString() === itemId);
    if (idx === -1) return res.status(404).json({ message: 'Cart item not found' });

    cart.items.splice(idx, 1);
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const cart = await Cart.findOne({ user: userId }) || { items: [] };
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Merge guest cart (from frontend localStorage) into user's DB cart.
 * Body: { items: [ { productId, size, qty }, ... ] }
 * Protected: user must be logged in (call this after frontend login).
 */
exports.mergeCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const guestItems = Array.isArray(req.body.items) ? req.body.items : [];
    if (guestItems.length === 0) {
      const cart = await Cart.findOne({ user: userId }) || { items: [] };
      return res.json(cart);
    }

    const cart = await getOrCreateCart(userId);

    // For each guest item, find product details and merge
    for (const gi of guestItems) {
      const { productId, size, qty = 1 } = gi;
      if (!productId || !size) continue; // ignore invalid entries

      const product = await Product.findById(productId);
      if (!product) continue; // skip if product no longer exists

      const existingIndex = cart.items.findIndex(
        (i) => i.product.toString() === productId && i.size === size
      );

      if (existingIndex > -1) {
        cart.items[existingIndex].qty += Number(qty);
      } else {
        cart.items.push({
          product: product._id,
          name: product.name,
          size,
          qty: Number(qty),
          price: product.price,
        });
      }
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error('mergeCart error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

