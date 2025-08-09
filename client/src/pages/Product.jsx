import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const { addItem } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data.product));
  }, [id]);

  if (!product) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 grid md:grid-cols-2 gap-6">
      <img src={product.images?.[0] || 'https://via.placeholder.com/600'} alt={product.name} className="w-full rounded" />
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <div className="font-bold text-xl mb-4">${product.price?.toFixed(2)}</div>
        {product.sizes?.length > 0 && (
          <div className="mb-3">
            <label className="block text-sm mb-1">Size</label>
            <select className="border rounded px-2 py-1" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Select size</option>
              {product.sizes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
        {product.colors?.length > 0 && (
          <div className="mb-4">
            <label className="block text-sm mb-1">Color</label>
            <select className="border rounded px-2 py-1" value={color} onChange={(e) => setColor(e.target.value)}>
              <option value="">Select color</option>
              {product.colors.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        )}
        <button
          className="bg-black text-white px-4 py-2 rounded"
          onClick={() => addItem(product, { size, color })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}