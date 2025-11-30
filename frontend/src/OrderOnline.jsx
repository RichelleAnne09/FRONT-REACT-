import React, { useState } from 'react';
import { ShoppingCart, Home, Search, X, Plus, Minus, Trash2 } from 'lucide-react';

export default function RestaurantOrder() {
  const [activeTab, setActiveTab] = useState('Appetizers');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const categories = ['Main Courses', 'Appetizers', 'Noodles', 'Desserts', 'Beverages'];

  const menuItems = {
    'Main Courses': [],
    'Appetizers': [
      {
        id: 1,
        name: 'Lumpiang Shanghai',
        description: 'Crispy fried spring rolls with ground pork',
        price: 180,
        emoji: '🥟',
        category: 'Appetizers'
      },
      {
        id: 2,
        name: 'Fresh Lumpia',
        description: 'Fresh vegetables wrapped in crepe with peanut sauce',
        price: 150,
        emoji: '🌯',
        category: 'Appetizers'
      },
      {
        id: 3,
        name: 'Calamares',
        description: 'Crispy fried squid rings with spicy vinegar',
        price: 280,
        emoji: '🦑',
        category: 'Appetizers'
      },
      {
        id: 4,
        name: "Tokwa't Baboy",
        description: 'Fried tofu and pork with soy-vinegar sauce',
        price: 200,
        emoji: '🍲',
        category: 'Appetizers'
      }
    ],
    'Noodles': [],
    'Desserts': [],
    'Beverages': []
  };

  const handleAddToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert(`Order placed! Total: ₱${getTotalPrice()}\nThank you for your order!`);
    setCartItems([]);
    setShowCart(false);
  };

  const filteredItems = menuItems[activeTab].filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-slate-800 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <span className="text-2xl">🍜</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">Order Online</h1>
              <p className="text-sm text-gray-300">Agot's Restaurant</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition">
              <Home size={18} />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button 
              onClick={() => setShowCart(true)}
              className="relative bg-yellow-500 p-3 rounded-lg hover:bg-yellow-600 transition"
            >
              <ShoppingCart size={20} className="text-slate-800" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                activeTab === category
                  ? 'bg-yellow-500 text-slate-800'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                {/* Food Image Area */}
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 h-48 flex items-center justify-center">
                  <span className="text-7xl">{item.emoji}</span>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full mb-3">
                    {item.category}
                  </span>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{item.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-yellow-600">₱{item.price}</span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-slate-800 font-semibold px-6 py-2 rounded-lg transition flex items-center gap-2"
                    >
                      <span className="text-lg">+</span>
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No items available in this category.</p>
            </div>
          )}
        </div>
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowCart(false)}>
          <div 
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <style>{`
              @keyframes slide-in {
                from {
                  transform: translateX(100%);
                }
                to {
                  transform: translateX(0);
                }
              }
              .animate-slide-in {
                animation: slide-in 0.3s ease-out;
              }
            `}</style>
            {/* Cart Header */}
            <div className="flex items-center justify-between p-6 border-b bg-slate-800 text-white">
              <div className="flex items-center gap-3">
                <ShoppingCart size={24} />
                <h2 className="text-xl font-bold">Your Cart</h2>
              </div>
              <button 
                onClick={() => setShowCart(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-2">Add some delicious items to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
                      <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-3xl">{item.emoji}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-600">₱{item.price} each</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 bg-gray-200 hover:bg-gray-300 rounded transition"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 bg-yellow-500 hover:bg-yellow-600 rounded transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="text-right min-w-[80px]">
                        <p className="font-bold text-lg">₱{item.price * item.quantity}</p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="border-t p-6 space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-semibold">Total Items:</span>
                  <span className="font-bold">{getTotalItems()}</span>
                </div>
                <div className="flex justify-between items-center text-2xl">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold text-yellow-600">₱{getTotalPrice()}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-800 font-bold py-4 rounded-lg transition text-lg"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}