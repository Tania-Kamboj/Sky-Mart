import React from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const added = isInCart(product.id);

  return (
    <div className="product-card group flex flex-col h-full">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 p-4 rounded-t-2xl">
        <img 
          src={product.thumbnail || product.image} 
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium text-sky-300 px-2 py-1 rounded-md border border-gray-200">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-medium text-gray-700 line-clamp-2 mb-2 group-hover:text-gray-900 transition-colors">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-500 text-sm">★</span>
          <span className="text-xs text-gray-500">{product.rating} ({product.stock} reviews)</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-sky-300">${product.price.toFixed(2)}</span>
          
          <button
            onClick={() => addToCart(product)}
            disabled={added}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              added 
                ? 'bg-green-500/20 text-green-600 border border-green-500/50 cursor-default' 
                : 'bg-sky-300 hover:bg-sky-400 text-white hover:shadow-lg hover:shadow-sky-300/30'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;