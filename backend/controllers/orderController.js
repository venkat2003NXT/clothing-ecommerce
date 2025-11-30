const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');
const sendOrderEmail = require('../utils/sendEmail');

/**
 * Create order (from request items OR from user's cart)
 * - Validate stock for each item
 * - Decrement stock
 * - Create order, clear cart, send email
 */
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const itemsFromBody = req.body.items;
    let items = [];

    if (Array.isArray(itemsFromBody) && itemsFromBody.length > 0) {
      // Build items using product details from DB (price/name)
      for (const it of itemsFromBody) {
        const { productId, size, qty } = it;
        const p = await Product.findById(productId);
        if (!p) return res.status(400).json({ message: `Product not found: ${productId}` });

        items.push({
          product: p._id,
          name: p.name,
          size,
          qty: Number(qty),
          price: p.price,
        });
      }
    } else {
      // Use cart items
      const cart = await Cart.findOne({ user: userId });
      if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
      items = cart.items.map((i) => ({
        product: i.product,
        name: i.name,
        size: i.size,
        qty: i.qty,
        price: i.price,
      }));
    }

    // 1) Validate stock for each item
    for (const it of items) {
      const p = await Product.findById(it.product);
      if (!p) return res.status(400).json({ message: `Product not found: ${it.product}` });
      if (typeof p.stock === 'number' && p.stock < it.qty) {
        return res.status(400).json({ message: `Insufficient stock for "${p.name}". Available: ${p.stock}, requested: ${it.qty}` });
      }
    }

    // 2) Decrement stock (best-effort)
    // Note: for high-concurrency systems use transactions; this simple approach works for development.
    const decrementPromises = items.map((it) =>
      Product.findByIdAndUpdate(it.product, { $inc: { stock: -Math.abs(Number(it.qty)) } }, { new: true })
    );
    await Promise.all(decrementPromises);

    // 3) Calculate total
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    // 4) Create order
    const order = await Order.create({
      user: userId,
      items,
      totalPrice,
      orderDate: new Date(),
      status: 'Processing',
    });

    // 5) Clear user's cart
    await Cart.findOneAndUpdate({ user: userId }, { items: [] });

    // 6) Send confirmation email (attempt)
    const user = await User.findById(userId);
    try {
      await sendOrderEmail(order, user);
    } catch (emailErr) {
      console.error('Email error:', emailErr);
      // Order created but email failed — return 201 with message
      return res.status(201).json({ message: 'Order created but email failed', order });
    }

    res.status(201).json({ message: 'Order created and email sent', order });
  } catch (err) {
    console.error('createOrder error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user && req.user && order.user._id.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Login required' });

    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
