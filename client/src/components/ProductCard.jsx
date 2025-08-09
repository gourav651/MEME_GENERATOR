import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="border rounded-lg overflow-hidden flex flex-col">
      <Link to={`/product/${product._id}`}>
        <img src={product.images?.[0] || 'https://via.placeholder.com/300'} alt={product.name} className="w-full h-56 object-cover" />
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 mb-2 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold">${product.price.toFixed(2)}</span>
          <button className="bg-black text-white px-3 py-1 rounded" onClick={() => addItem(product)}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}