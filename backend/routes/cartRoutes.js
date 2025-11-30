const express = require('express');
const router = express.Router();
const { addToCart, updateCartItem, removeCartItem, getCart, mergeCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.post('/add', protect, addToCart);
router.put('/update', protect, updateCartItem);
router.delete('/remove/:itemId', protect, removeCartItem);
router.get('/', protect, getCart);

// Merge guest cart into user's cart (call this after front-end performs login)
router.post('/merge', protect, mergeCart);

module.exports = router;
