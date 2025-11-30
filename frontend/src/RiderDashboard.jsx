import React, { useState } from 'react';
import { Package, DollarSign, Star, Clock, MapPin, Phone, CheckCircle, Navigation, TrendingUp, AlertCircle, User } from 'lucide-react';

export default function RiderDashboard() {
  const [riderStatus, setRiderStatus] = useState('available');
  const [activeTab, setActiveTab] = useState('assigned');

  const stats = [
    {
      title: "Today's Deliveries",
      value: '12',
      subtitle: '+3 from yesterday',
      icon: Package,
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: "Today's Earnings",
      value: '₱840',
      subtitle: 'From 12 deliveries',
      icon: DollarSign,
      color: 'bg-yellow-500',
      lightBg: 'bg-yellow-50',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Average Rating',
      value: '4.9',
      subtitle: 'Based on 156 reviews',
      icon: Star,
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Avg. Delivery Time',
      value: '18 min',
      subtitle: 'Below target of 25min',
      icon: Clock,
      color: 'bg-green-500',
      lightBg: 'bg-green-50',
      textColor: 'text-green-600'
    }
  ];

  const deliveries = [
    {
      id: 'ORD-045',
      deliveryId: 'DEL-001',
      customer: 'Juan Dela Cruz',
      address: '123 Rizal St, Manila',
      distance: '2.5 km away',
      phone: '+63 912 345 6789',
      items: 3,
      amount: '₱850',
      status: 'assigned',
      priority: 'high'
    },
    {
      id: 'ORD-046',
      deliveryId: 'DEL-002',
      customer: 'Maria Santos',
      address: '456 Mabini Ave, Quezon City',
      distance: '3.2 km away',
      phone: '+63 923 456 7890',
      items: 2,
      amount: '₱650',
      status: 'assigned',
      priority: 'normal'
    },
    {
      id: 'ORD-043',
      deliveryId: 'DEL-003',
      customer: 'Pedro Reyes',
      address: '789 Del Pilar St, Makati',
      distance: '1.8 km away',
      phone: '+63 934 567 8901',
      items: 5,
      amount: '₱1,200',
      status: 'completed',
      completedTime: '2:30 PM',
      rating: 5
    },
    {
      id: 'ORD-042',
      deliveryId: 'DEL-004',
      customer: 'Ana Garcia',
      address: '321 Luna St, Manila',
      distance: '2.1 km away',
      phone: '+63 945 678 9012',
      items: 4,
      amount: '₱920',
      status: 'completed',
      completedTime: '1:45 PM',
      rating: 5
    }
  ];

  const assignedDeliveries = deliveries.filter(d => d.status === 'assigned');
  const completedDeliveries = deliveries.filter(d => d.status === 'completed');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-orange-500">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Rider Dashboard</h1>
                <p className="text-gray-600 font-medium">Miguel Santos • Rider ID: R001</p>
              </div>
            </div>
            <button 
              onClick={() => setRiderStatus(riderStatus === 'available' ? 'offline' : 'available')}
              className={`px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                riderStatus === 'available' 
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'bg-gray-400 text-white hover:bg-gray-500'
              }`}
            >
              {riderStatus === 'available' ? '● Available' : '○ Offline'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border-l-4 border-orange-500">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-sm text-gray-600 font-semibold mb-2">{stat.title}</div>
              <div className={`text-4xl font-bold text-gray-900 mb-1`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-500">{stat.subtitle}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-md">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('assigned')}
              className={`flex-1 px-6 py-4 font-bold transition-all ${
                activeTab === 'assigned'
                  ? 'text-orange-600 border-b-4 border-orange-500 bg-orange-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Assigned Deliveries ({assignedDeliveries.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 px-6 py-4 font-bold transition-all ${
                activeTab === 'history'
                  ? 'text-orange-600 border-b-4 border-orange-500 bg-orange-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Delivery History
            </button>
          </div>

          {/* Deliveries List */}
          <div className="p-6 space-y-6 bg-gray-50 rounded-b-xl">
            {(activeTab === 'assigned' ? assignedDeliveries : completedDeliveries).map((delivery) => (
              <div key={delivery.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden border-2 border-gray-200">
                {/* Card Header */}
                <div className={`p-4 flex items-center justify-between ${
                  delivery.status === 'assigned' ? 'bg-orange-500' : 'bg-green-500'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="text-white">
                      <div className="text-2xl font-bold">{delivery.id}</div>
                      <div className="text-sm opacity-90">{delivery.deliveryId}</div>
                    </div>
                    {delivery.priority === 'high' && delivery.status === 'assigned' && (
                      <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        URGENT
                      </span>
                    )}
                  </div>
                  <div className="text-right text-white">
                    <div className="text-3xl font-bold">{delivery.amount}</div>
                    <div className="text-sm opacity-90">{delivery.items} items</div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-lg mb-1">{delivery.customer}</div>
                          <div className="text-gray-600 text-sm mb-1">{delivery.address}</div>
                          <div className="text-orange-600 font-bold text-sm">{delivery.distance}</div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Contact Number</div>
                          <div className="text-gray-900 font-bold">{delivery.phone}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {delivery.status === 'assigned' && (
                    <div className="grid md:grid-cols-2 gap-4">
                      <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-md">
                        <CheckCircle className="w-5 h-5" />
                        Accept Delivery
                      </button>
                      <button className="w-full py-4 bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-bold rounded-xl transition-all flex items-center justify-center gap-3">
                        <Navigation className="w-5 h-5" />
                        View Route
                      </button>
                    </div>
                  )}

                  {delivery.status === 'completed' && (
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <div className="font-bold text-gray-900">Completed</div>
                            <div className="text-sm text-gray-600">Delivered at {delivery.completedTime}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < delivery.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}