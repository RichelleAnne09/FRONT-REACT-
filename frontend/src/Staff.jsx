import React, { useState } from 'react';
import { Search, Bell, Clock, Package, Truck, Users, Filter, ChevronDown, Eye, Edit2, Trash2, MoreHorizontal } from 'lucide-react';

export default function StaffDashboard() {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      customer: 'Juan Dela Cruz',
      items: 'Chicken Adobo, Pancit Canton',
      time: '10 mins ago',
      status: 'pending'
    },
    {
      id: 'ORD-002',
      customer: 'Maria Santos',
      items: 'Sinigang, Lumpia',
      time: '15 mins ago',
      status: 'preparing'
    },
    {
      id: 'ORD-003',
      customer: 'Pedro Reyes',
      items: 'Kare-Kare, Rice',
      time: '20 mins ago',
      status: 'ready'
    },
    {
      id: 'ORD-004',
      customer: 'Ana Garcia',
      items: 'Lechon Kawali, Ensalada',
      time: '25 mins ago',
      status: 'pending'
    }
  ]);

  const [filterStatus, setFilterStatus] = useState('all');

  const stats = [
    {
      title: 'Pending Orders',
      count: 8,
      subtitle: 'Waiting to prepare',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      title: 'In Preparation',
      count: 5,
      subtitle: 'Being prepared',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Ready for Delivery',
      count: 3,
      subtitle: 'Awaiting riders',
      icon: Truck,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Available Riders',
      count: 2,
      subtitle: 'Ready to deliver',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    }
  ];

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-orange-500 text-white',
      preparing: 'bg-blue-500 text-white',
      ready: 'bg-green-500 text-white'
    };
    return styles[status] || 'bg-gray-500 text-white';
  };

  const getStatusText = (status) => {
    const text = {
      pending: 'pending',
      preparing: 'preparing',
      ready: 'ready'
    };
    return text[status] || status;
  };

  const markAsReady = (orderId) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'ready' } : order
    ));
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Enhanced Header */}
      <header className="bg-white shadow-md border-b border-gray-100">
        <div className="px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 flex-1">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Agot's Restaurant</h1>
                  <p className="text-xs text-gray-500">Staff Management System</p>
                </div>
              </div>
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search orders, customers, menu items..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-3 hover:bg-gray-50 rounded-xl transition-all">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="w-11 h-11 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
                  A
                </div>
                <div>
                  <div className="font-bold text-sm text-gray-900">Admin</div>
                  <div className="text-xs text-gray-500">Manager</div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Staff Dashboard</h2>
          <p className="text-gray-600 text-lg">Manage orders and coordinate deliveries efficiently</p>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div key={index} className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border-2 ${stat.borderColor} overflow-hidden group`}>
              <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bgColor} rounded-full -mr-16 -mt-16 opacity-50 group-hover:scale-110 transition-transform`}></div>
              <div className="relative">
                <div className={`w-14 h-14 ${stat.bgColor} rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <div className={`text-5xl font-bold mb-2 ${stat.color}`}>
                  {stat.count}
                </div>
                <div className="text-sm font-bold text-gray-900 mb-1">{stat.title}</div>
                <div className="text-xs text-gray-500">{stat.subtitle}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Orders Section with Enhanced Design */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Search and Filter Bar */}
          <div className="bg-gradient-to-r from-gray-50 to-white p-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
              <button className="p-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-orange-300 transition-all">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
              <select 
                className="px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium text-gray-700 cursor-pointer hover:border-orange-300 transition-all"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Orders</option>
                <option value="pending">Pending</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
              </select>
            </div>
          </div>

          {/* Orders Table with Enhanced Styling */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Active Orders</h3>
              <div className="text-sm text-gray-500">
                Showing <span className="font-bold text-gray-900">{filteredOrders.length}</span> orders
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gray-50">
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Order ID</th>
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Customer</th>
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Items</th>
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Time</th>
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-bold text-gray-700 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, index) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-orange-50 hover:to-transparent transition-all group">
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-1.5 h-14 rounded-full ${
                            order.status === 'pending' ? 'bg-gradient-to-b from-orange-400 to-orange-600' :
                            order.status === 'preparing' ? 'bg-gradient-to-b from-blue-400 to-blue-600' : 
                            'bg-gradient-to-b from-green-400 to-green-600'
                          }`}></div>
                          <span className="font-bold text-gray-900">{order.id}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="font-semibold text-gray-900">{order.customer}</div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="text-gray-600 text-sm">{order.items}</div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Clock className="w-4 h-4" />
                          {order.time}
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide shadow-sm ${getStatusBadge(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-2">
                          {order.status === 'preparing' && (
                            <button 
                              onClick={() => markAsReady(order.id)}
                              className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                            >
                              <Truck className="w-4 h-4" />
                              Mark Ready
                            </button>
                          )}
                          <button className="p-2.5 hover:bg-gray-100 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                            <Eye className="w-5 h-5 text-gray-600" />
                          </button>
                          <button className="p-2.5 hover:bg-gray-100 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}