import React, { useState } from 'react';
import { Home, LogOut, ShoppingBag, Calendar, Award, User, Star, TrendingUp, Package, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';

export default function RestaurantDashboard() {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState('orders');

  const orders = [
    {
      id: '1234',
      status: 'delivered',
      items: ['Adobo Combo', 'Sinigang'],
      date: '2024-12-18',
      total: 850,
      rating: null
    },
    {
      id: '1189',
      status: 'delivered',
      items: ['Kare-Kare', 'Lechon Kawali'],
      date: '2024-12-15',
      total: 450,
      rating: 5
    },
    {
      id: '1056',
      status: 'delivered',
      items: ['Sisig', 'Bulalo'],
      date: '2024-12-10',
      total: 720,
      rating: 4
    }
  ];

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const rewardsProgress = (2450 / 5000) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center shadow-md">
                <Package className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Agot's Restaurant</span>
            </div>
            <div className="flex items-center space-x-6">
              <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
                <ShoppingBag className="w-5 h-5" />
                <span>Order Now</span>
              </button>
              <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                JD
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800 mb-1">Welcome back, John!</h1>
                <p className="text-slate-600">Manage your orders, reservations, and rewards</p>
              </div>
            </div>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              🛒 Order Now
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-orange-600 text-sm font-medium mb-1">Total Orders</p>
                <p className="text-4xl font-bold text-orange-900">24</p>
              </div>
              <div className="bg-orange-200 p-3 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+3 this month</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-blue-600 text-sm font-medium mb-1">Reservations</p>
                <p className="text-4xl font-bold text-blue-900">2</p>
              </div>
              <div className="bg-blue-200 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center text-blue-600 text-sm">
              <span>1 upcoming</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-purple-600 text-sm font-medium mb-1">Loyalty Points</p>
                <p className="text-4xl font-bold text-purple-900">2450</p>
              </div>
              <div className="bg-purple-200 p-3 rounded-lg">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center text-purple-600 text-sm">
              <span>2,550 to Platinum</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-green-600 text-sm font-medium mb-1">Member Tier</p>
                <p className="text-4xl font-bold text-green-900">Gold</p>
              </div>
              <div className="bg-green-200 p-3 rounded-lg">
                <Star className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <span>15% discount</span>
            </div>
          </div>
        </div>

        {/* Rewards Progress */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold mb-1">Platinum Tier Progress</h3>
              <p className="text-purple-100">Earn 2,550 more points to unlock exclusive benefits!</p>
            </div>
            <Award className="w-12 h-12 text-white opacity-80" />
          </div>
          <div className="bg-white bg-opacity-30 rounded-full h-4 mb-2 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${rewardsProgress}%` }}
            ></div>
          </div>
          <p className="text-sm text-purple-100">2,450 / 5,000 points (49%)</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-2xl shadow-lg border-b border-slate-200">
          <div className="flex space-x-1 p-2">
            {['orders', 'reservations', 'rewards', 'profile'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Order History */}
        <div className="bg-white rounded-b-2xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Order History</h2>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all">
              New Order
            </button>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-lg font-bold text-slate-800">#{order.id}</span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-2">{order.items.join(', ')}</p>
                    <p className="text-sm text-slate-500">📅 {order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-orange-600 mb-3">₱{order.total}</p>
                    <div className="flex space-x-2">
                      <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                        Reorder
                      </button>
                      <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors flex items-center space-x-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>Feedback</span>
                      </button>
                    </div>
                  </div>
                </div>

                {order.rating && (
                  <div className="mt-4 pt-4 border-t border-slate-200 flex items-center space-x-2">
                    <span className="text-sm text-slate-600">Your rating:</span>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < order.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                )}

                <button
                  onClick={() => toggleOrder(order.id)}
                  className="mt-4 text-orange-600 hover:text-orange-700 font-medium flex items-center space-x-1"
                >
                  <span>{expandedOrder === order.id ? 'Hide' : 'View'} Details</span>
                  {expandedOrder === order.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {expandedOrder === order.id && (
                  <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Subtotal:</span>
                      <span className="font-medium">₱{order.total - 50}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Delivery Fee:</span>
                      <span className="font-medium">₱50</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t border-slate-200">
                      <span>Total:</span>
                      <span className="text-orange-600">₱{order.total}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}