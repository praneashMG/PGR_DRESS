import React, { useState } from 'react';
import { Package, Clock, CheckCircle, XCircle, Eye, Edit, Truck, MapPin, Calendar, User, Phone, Mail, TrendingUp, DollarSign, Filter, Search, Download, RefreshCw } from 'lucide-react';
import { useOrders } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';

const AdminOrdersPage: React.FC = () => {
  const { getAllOrders, updateOrderStatus } = useOrders();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const orders = getAllOrders();
  
  // Filter orders based on search and date
  const filteredOrdersBySearch = orders.filter(order => {
    const matchesSearch = searchQuery === '' || 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const orderDate = new Date(order.date);
      const today = new Date();
      const diffTime = today.getTime() - orderDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      switch (dateFilter) {
        case 'today':
          matchesDate = diffDays <= 1;
          break;
        case 'week':
          matchesDate = diffDays <= 7;
          break;
        case 'month':
          matchesDate = diffDays <= 30;
          break;
      }
    }
    
    return matchesSearch && matchesDate;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'pending':
        return <Package className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const filteredOrders = activeTab === 'all' ? filteredOrdersBySearch : filteredOrdersBySearch.filter(order => order.status === activeTab);

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const todayOrders = orders.filter(order => {
    const orderDate = new Date(order.date);
    const today = new Date();
    return orderDate.toDateString() === today.toDateString();
  }).length;

  const handleStatusUpdate = (orderId: string, newStatus: any) => {
    updateOrderStatus(orderId, newStatus);
  };

  const handleViewDetails = (order: any) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Order Management Dashboard
          </h1>
          <p className="text-xl text-gray-600">Manage and track all customer orders with advanced analytics</p>
        </div>

        {/* Enhanced Order Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{orders.length}</p>
                <p className="text-xs text-green-600 font-medium">+12% from last month</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Today's Orders</p>
                <p className="text-3xl font-bold text-gray-900">{todayOrders}</p>
                <p className="text-xs text-blue-600 font-medium">Active today</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
                <p className="text-xs text-green-600 font-medium">+8% from last month</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Pending Orders</p>
                <p className="text-3xl font-bold text-gray-900">{orders.filter(o => o.status === 'pending').length}</p>
                <p className="text-xs text-yellow-600 font-medium">Needs attention</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Delivered</p>
                <p className="text-3xl font-bold text-gray-900">{orders.filter(o => o.status === 'delivered').length}</p>
                <p className="text-xs text-green-600 font-medium">Successfully completed</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search orders, customers, or order numbers..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Order Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { key: 'all', label: 'All Orders', count: orders.length },
            { key: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
            { key: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
            { key: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
            { key: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
            { key: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-md hover:shadow-lg'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Order</th>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Customer</th>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Date</th>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Status</th>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Total</th>
                  <th className="text-left py-6 px-6 font-bold text-gray-900 text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-blue-50 transition-colors duration-200">
                    <td className="py-6 px-6">
                      <div>
                        <p className="font-bold text-gray-900 text-lg">{order.orderNumber}</p>
                        <p className="text-sm text-gray-600 font-medium">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                        {order.paymentMethod && (
                          <p className="text-xs text-blue-600 font-medium">{order.paymentMethod}</p>
                        )}
                      </div>
                    </td>
                    <td className="py-6 px-6">
                      <div>
                        <p className="font-semibold text-gray-900">{order.customer.name}</p>
                        <p className="text-sm text-gray-600">{order.customer.email}</p>
                        <p className="text-xs text-gray-500">{order.customer.phone}</p>
                      </div>
                    </td>
                    <td className="py-6 px-6">
                      <div>
                        <p className="font-medium text-gray-900">{new Date(order.date).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-500">{new Date(order.date).toLocaleTimeString()}</p>
                      </div>
                    </td>
                    <td className="py-6 px-6">
                      <span className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-bold shadow-md ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="capitalize">{order.status}</span>
                      </span>
                    </td>
                    <td className="py-6 px-6">
                      <p className="text-xl font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    </td>
                    <td className="py-6 px-6">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleViewDetails(order)}
                          className="p-3 text-blue-600 hover:bg-blue-100 rounded-xl transition-colors shadow-md hover:shadow-lg transform hover:scale-110"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                          className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium shadow-md"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100">
              <Package className="w-20 h-20 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No orders found</h3>
              <p className="text-gray-600 text-lg">
              {activeTab === 'all' 
                ? "No orders have been placed yet." 
                : `No ${activeTab} orders found.`}
              </p>
            </div>
          </div>
        )}

        {/* Order Details Modal */}
        {showOrderDetails && selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Order Details</h2>
                  <button
                    onClick={() => setShowOrderDetails(false)}
                    className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <XCircle className="w-8 h-8" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Order Info */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <Package className="w-6 h-6 mr-2 text-blue-600" />
                      Order Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Order Number:</span>
                        <span className="font-bold text-blue-600">{selectedOrder.orderNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Date:</span>
                        <span className="font-bold">{new Date(selectedOrder.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Status:</span>
                        <span className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-bold ${getStatusColor(selectedOrder.status)}`}>
                          {getStatusIcon(selectedOrder.status)}
                          <span className="capitalize">{selectedOrder.status}</span>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 font-medium">Total:</span>
                        <span className="font-bold text-2xl text-green-600">${selectedOrder.total.toFixed(2)}</span>
                      </div>
                      {selectedOrder.paymentMethod && (
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Payment:</span>
                          <span className="font-bold">{selectedOrder.paymentMethod}</span>
                        </div>
                      )}
                      </div>
                      {selectedOrder.canCancel && (
                        <div className="flex justify-between">
                          <span className="text-gray-600 font-medium">Cancel Deadline:</span>
                          <span className="font-bold text-red-600">{new Date(selectedOrder.cancelDeadline).toLocaleDateString()}</span>
                        </div>
                      )}

                    {/* Customer Info */}
                    <h3 className="text-xl font-bold text-gray-900 mb-6 mt-8 flex items-center">
                      <User className="w-6 h-6 mr-2 text-blue-600" />
                      Customer Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <User className="w-5 h-5 text-blue-500" />
                        <span className="font-semibold">{selectedOrder.customer.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-5 h-5 text-blue-500" />
                        <span>{selectedOrder.customer.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-5 h-5 text-blue-500" />
                        <span>{selectedOrder.customer.phone}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-5 h-5 text-blue-500 mt-1" />
                        <div>
                          <p>{selectedOrder.customer.address}</p>
                          <p>{selectedOrder.customer.city}, {selectedOrder.customer.state} {selectedOrder.customer.zipCode}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tracking Info */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
                    {selectedOrder.tracking && (
                      <>
                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                          <Truck className="w-6 h-6 mr-2 text-green-600" />
                          Tracking Information
                        </h3>
                        <div className="space-y-4 mb-6">
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">Tracking Number:</span>
                            <span className="font-bold text-green-600">{selectedOrder.tracking.trackingNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">Carrier:</span>
                            <span className="font-bold">{selectedOrder.tracking.carrier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">Current Location:</span>
                            <span className="font-bold">{selectedOrder.tracking.currentLocation}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">Estimated Delivery:</span>
                            <span className="font-bold">{new Date(selectedOrder.tracking.estimatedDelivery).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-gray-900 mb-6">Tracking Timeline</h4>
                        <div className="space-y-4">
                          {selectedOrder.tracking.timeline.map((step: any, index: number) => (
                            <div key={index} className="flex items-center space-x-4">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                step.completed ? 'bg-green-500 text-white' : 'bg-gray-300'
                              }`}></div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <span className={`font-bold ${
                                    step.completed ? 'text-gray-900' : 'text-gray-500'
                                  }`}>
                                    {step.status}
                                  </span>
                                  {step.date && (
                                    <span className="text-sm text-gray-600 font-medium">
                                      {new Date(step.date).toLocaleDateString()}
                                    </span>
                                  )}
                                </div>
                                {step.location && (
                                  <p className="text-sm text-gray-500">{step.location}</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Package className="w-6 h-6 mr-2 text-purple-600" />
                    Order Items
                  </h3>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center space-x-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl shadow-md"
                        />
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h4>
                          <p className="text-sm text-gray-600 font-medium">Quantity: {item.quantity}</p>
                          <p className="text-sm text-gray-600 font-medium">Price: ${item.price.toFixed(2)} each</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-600">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4 mt-8">
                  <button
                    onClick={() => setShowOrderDetails(false)}
                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold shadow-md"
                  >
                    Close
                  </button>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => {
                      handleStatusUpdate(selectedOrder.id, e.target.value);
                      setSelectedOrder({...selectedOrder, status: e.target.value});
                    }}
                    className="px-6 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold shadow-md"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrdersPage;