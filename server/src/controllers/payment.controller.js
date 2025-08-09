import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

export async function createPaymentIntent(req, res) {
  try {
    const { amount, currency } = req.body; // amount in cents
    if (!amount) return res.status(400).json({ message: 'Amount required' });
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: currency || 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: { userId: req.user?._id?.toString() || 'guest' },
    });
    res.json({ clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id });
  } catch (e) {
    res.status(500).json({ message: 'Payment error' });
  }
}