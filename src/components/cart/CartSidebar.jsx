import React from 'react';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartSidebar = () => {
  const { 
    isSidebarOpen, 
    closeSidebar, 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal 
  } = useCart();

  if (!isSidebarOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={closeSidebar}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-black z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
          <div className="flex items-center">
            <h2 className="text-xl font-bold text-white">Cart</h2>
            <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              {cartItems.length} Items
            </span>
          </div>
          <button 
            onClick={closeSidebar}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">Your cart is empty</p>
              <button 
                onClick={closeSidebar}
                className="mt-4 text-sky-300 hover:text-sky-400 font-medium"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="bg-gray-900/50 p-4 rounded-xl border border-white/20">
                <div className="flex gap-4">
                  <img 
                    src={item.thumbnail || item.image} 
                    alt={item.title} 
                    className="w-20 h-20 object-contain bg-white rounded-lg"
                  />
                  <div className="flex-grow">
                    <h3 className="text-sm font-medium text-white line-clamp-2">{item.title}</h3>
                    <p className="text-sky-300 font-bold mt-1">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-white rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Minus className="w-4 h-4 text-black" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Plus className="w-4 h-4 text-black" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Total */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-800 bg-gray-950/50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold text-white">${getCartTotal().toFixed(2)}</span>
            </div>
            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-xl transition-all">
              Checkout →
            </button>
            <button 
              onClick={closeSidebar}
              className="w-full mt-2 text-gray-400 hover:text-white font-medium"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;