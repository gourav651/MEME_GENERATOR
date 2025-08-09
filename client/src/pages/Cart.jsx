import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <p>Cart is empty. <Link className="underline" to="/">Shop now</Link></p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((i) => (
              <div key={i.key} className="flex gap-4 border p-3 rounded">
                <img src={i.image || 'https://via.placeholder.com/120'} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-semibold">{i.name}</div>
                  <div className="text-sm text-gray-600">{i.size} {i.color}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <input type="number" min={1} value={i.quantity} onChange={(e) => updateQuantity(i.key, Number(e.target.value))} className="w-16 border rounded px-2 py-1" />
                    <button className="text-red-600" onClick={() => removeItem(i.key)}>Remove</button>
                  </div>
                </div>
                <div className="font-bold">${(i.price * i.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="border rounded p-4 h-fit">
            <div className="flex justify-between mb-2"><span>Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></div>
            <Link className="block bg-black text-white text-center py-2 rounded mt-4" to="/checkout">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}