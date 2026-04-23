import express from 'express';
import { SimpleDB } from '../lib/simpleDb.ts';
import { authenticate } from '../lib/middleware.ts';

const router = express.Router();
const Order = new SimpleDB('orders');
const User = new SimpleDB('users');

router.post('/', authenticate, async (req: any, res) => {
  try {
    const { products, totalAmount } = req.body;
    const order = await Order.insertOne({
      userId: req.user.id,
      products,
      totalAmount,
      status: 'Pending'
    });

    await User.findByIdAndUpdate(req.user.id, { $inc: { loyaltyPoints: Math.floor(totalAmount / 10) } });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my-orders', authenticate, async (req: any, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
