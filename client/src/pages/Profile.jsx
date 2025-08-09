import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/client.js';

export default function Profile() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/mine').then((res) => setOrders(res.data.orders));
  }, []);

  if (!user) return <div className="mx-auto max-w-6xl px-4 py-6">Please login.</div>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Hello, {user.name}</h1>
      <h2 className="font-semibold mb-2">Your Orders</h2>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o._id} className="border rounded p-3">
            <div className="flex justify-between">
              <div>Order #{o._id.slice(-6)}</div>
              <div className="capitalize">{o.status}</div>
            </div>
            <div className="text-sm text-gray-600">Items: {o.items.length} • Total: ${o.total?.toFixed(2)}</div>
          </div>
        ))}
        {orders.length === 0 && <div>No orders yet.</div>}
      </div>
    </div>
  );
}