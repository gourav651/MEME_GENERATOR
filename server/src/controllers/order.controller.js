import Order from '../models/Order.js';

export async function createOrder(req, res) {
  try {
    const { items, shippingAddress, subtotal, shipping, tax, total, currency, stripePaymentIntentId } = req.body;
    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      subtotal,
      shipping,
      tax,
      total,
      currency: currency || 'usd',
      stripePaymentIntentId,
    });
    res.status(201).json({ order });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
}

export async function getMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}

export async function getOrderById(req, res) {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) return res.status(404).json({ message: 'Not found' });
  res.json({ order });
}

export async function markOrderPaidByIntent(req, res) {
  const { paymentIntentId } = req.body;
  const order = await Order.findOne({ stripePaymentIntentId: paymentIntentId, user: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = 'paid';
  await order.save();
  res.json({ order });
}