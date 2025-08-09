import { useEffect, useMemo, useState } from 'react';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import api from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

function CheckoutForm({ clientSecret, total }) {
  const stripe = useStripe();
  const elements = useElements();
  const { items, clearCart, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    setError('');
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });
    if (stripeError) {
      setError(stripeError.message || 'Payment failed');
      setLoading(false);
      return;
    }
    try {
      await api.post('/orders', {
        items: items.map((i) => ({
          product: i.productId,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          image: i.image,
        })),
        shippingAddress: {},
        subtotal,
        shipping: 0,
        tax: 0,
        total,
        currency: 'usd',
        stripePaymentIntentId: paymentIntent.id,
      });
      setSuccess(true);
      clearCart();
    } catch (e) {
      setError('Order creation failed');
    } finally {
      setLoading(false);
    }
  }

  if (success) return <div className="p-4 bg-green-100 text-green-800 rounded">Payment successful! Order placed.</div>;

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <PaymentElement />
      {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}
      <button disabled={!stripe || loading} className="w-full bg-black text-white py-2 rounded">
        {loading ? 'Processing...' : `Pay $${(total).toFixed(2)}`}
      </button>
    </form>
  );
}

export default function Checkout() {
  const { user } = useAuth();
  const { subtotal } = useCart();
  const [clientSecret, setClientSecret] = useState('');
  const total = useMemo(() => subtotal, [subtotal]);

  useEffect(() => {
    if (!user) return;
    const amount = Math.round(total * 100);
    if (amount <= 0) return;
    api.post('/payments/intent', { amount, currency: 'usd' }).then((res) => setClientSecret(res.data.clientSecret));
  }, [total, user]);

  if (!user) return <div className="mx-auto max-w-6xl px-4 py-6">Please login to checkout.</div>;
  if (total <= 0) return <div className="mx-auto max-w-6xl px-4 py-6">Your cart is empty.</div>;

  const options = { clientSecret };

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      {clientSecret ? (
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm clientSecret={clientSecret} total={total} />
        </Elements>
      ) : (
        <div>Loading payment...</div>
      )}
    </div>
  );
}