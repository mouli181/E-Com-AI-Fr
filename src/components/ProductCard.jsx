import { ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const hasSizes = product.sizes && product.sizes.length > 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100 flex flex-col group h-full">
      <div className="relative pt-[100%] bg-gray-50 overflow-hidden">
        {product.imageUrl ? (
          <Link to={`/product/${product.id}`} className="absolute inset-0 z-10">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </Link>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            No image
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">
            <Link to={`/product/${product.id}`} className="hover:text-indigo-600 transition-colors">
              {product.name}
            </Link>
          </h3>
          <span className="text-lg font-bold text-indigo-600">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="text-sm text-gray-500 mb-2 line-clamp-2">
          {product.description}
        </p>

        {/* Display sizes if available */}
        <div className="flex-grow flex items-end mb-4">
          {hasSizes ? (
            <div className="flex flex-wrap gap-1">
              {product.sizes.map(size => (
                <span key={size} className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">
                  {size}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[10px] font-bold text-gray-400 uppercase">One Size</span>
          )}
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <span className={`text-xs font-semibold ${product.stock > 0 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-2.5 py-1 rounded-full`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
          {hasSizes ? (
            <button 
              disabled={product.stock === 0}
              onClick={() => navigate(`/product/${product.id}`)}
              className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
            >
              Select Size
            </button>
          ) : (
            <button 
              disabled={product.stock === 0}
              onClick={() => addToCart(product)}
              className="flex items-center justify-center bg-gray-900 hover:bg-indigo-600 text-white p-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-gray-900"
              title="Add to cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
