import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, MapPin, Calendar, Phone, Mail, User, ArrowLeft, Search, AlertCircle } from 'lucide-react';
import { useOrders } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';

const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById, getUserOrders } = useOrders();
  const { user } = useAuth();
  const [trackingInput, setTrackingInput] = useState(orderId || '');
  const [searchedOrder, setSearchedOrder] = useState<any>(null);
  const [searchMethod, setSearchMethod] = useState<'orderNumber' | 'email' | 'phone'>('orderNumber');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [showUserOrders, setShowUserOrders] = useState(false);

  const handleTrackingSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (searchMethod === 'orderNumber' && trackingInput.trim()) {
      const order = getOrderById(trackingInput) || 
                   getUserOrders(user?.email || '').find(o => o.orderNumber === trackingInput);
      setSearchedOrder(order);
      setShowUserOrders(false);
    } else if (searchMethod === 'email' && emailInput.trim()) {
      const orders = getUserOrders(emailInput.trim());
      setUserOrders(orders);
      setShowUserOrders(true);
      setSearchedOrder(null);
    } else if (searchMethod === 'phone' && phoneInput.trim()) {
      // Search by phone number across all orders
      const allOrders = getUserOrders(''); // This would need to be modified to search all orders
      const phoneOrders = allOrders.filter(order => 
        order.customer.phone.includes(phoneInput.trim())
      );
      setUserOrders(phoneOrders);
      setShowUserOrders(true);
      setSearchedOrder(null);
    }
  };

  const handleOrderSelect = (order: any) => {
    setSearchedOrder(order);
    setShowUserOrders(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'shipped':
        return 'text-blue-600 bg-blue-100';
      case 'processing':
        return 'text-yellow-600 bg-yellow-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-6 h-6" />;
      case 'shipped':
        return <Truck className="w-6 h-6" />;
      case 'processing':
        return <Package className="w-6 h-6" />;
      case 'pending':
        return <Clock className="w-6 h-6" />;
      case 'cancelled':
        return <Package className="w-6 h-6" />;
      default:
        return <Package className="w-6 h-6" />;
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'pending':
        return 20;
      case 'processing':
        return 40;
      case 'shipped':
        return 70;
      case 'delivered':
        return 100;
      case 'cancelled':
        return 0;
      default:
        return 0;
    }
  };

  const order = orderId ? getOrderById(orderId) : searchedOrder;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Track Your Order</h1>
          <div></div>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Search className="w-6 h-6 mr-3 text-blue-600" />
            Find Your Order
          </h2>
          
          {/* Search Method Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSearchMethod('orderNumber')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                searchMethod === 'orderNumber'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Order Number
            </button>
            <button
              onClick={() => setSearchMethod('email')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                searchMethod === 'email'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Email Address
            </button>
            <button
              onClick={() => setSearchMethod('phone')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                searchMethod === 'phone'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Phone Number
            </button>
          </div>

          <form onSubmit={handleTrackingSearch} className="space-y-4">
            {searchMethod === 'orderNumber' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Number or Order ID
                </label>
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter Order Number (e.g., ORD-1234567890) or Order ID"
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  You can find your order number in your confirmation email or receipt.
                </p>
              </div>
            )}

            {searchMethod === 'email' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter the email address used for the order"
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  We'll show all orders associated with this email address.
                </p>
              </div>
            )}

            {searchMethod === 'phone' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="Enter the phone number used for the order"
                  className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  We'll search for orders using this phone number.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {searchMethod === 'orderNumber' ? 'Track Order' : 'Find Orders'}
            </button>
          </form>

          {/* Help Section */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-blue-900 mb-2">Can't find your order information?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Check your email for the order confirmation</li>
                  <li>• Look for your receipt or invoice</li>
                  <li>• Try searching with the email or phone number used during checkout</li>
                  <li>• Contact our support team if you still need help</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* User Orders List */}
        {showUserOrders && userOrders.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Orders</h3>
            <div className="space-y-4">
              {userOrders.map((userOrder) => (
                <div
                  key={userOrder.id}
                  onClick={() => handleOrderSelect(userOrder)}
                  className="p-6 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{userOrder.orderNumber}</h4>
                      <p className="text-sm text-gray-600">
                        Placed on {new Date(userOrder.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        {userOrder.items.length} item{userOrder.items.length !== 1 ? 's' : ''} • ${userOrder.total.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(userOrder.status)}`}>
                        {getStatusIcon(userOrder.status)}
                        <span className="capitalize">{userOrder.status}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Orders Found */}
        {showUserOrders && userOrders.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100 mb-8">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">No Orders Found</h3>
            <p className="text-gray-600 mb-8">
              We couldn't find any orders with the provided information. Please check your details and try again.
            </p>
          </div>
        )}

        {/* Order Details */}
        {order ? (
          <div className="space-y-8">
            {/* Order Status Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Order #{order.orderNumber}</h2>
                    <p className="text-blue-100">Placed on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className={`flex items-center space-x-3 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm`}>
                    {getStatusIcon(order.status)}
                    <span className="text-xl font-semibold capitalize">{order.status}</span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="relative">
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div 
                      className="bg-white h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${getProgressPercentage(order.status)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-4 text-sm text-blue-100">
                    <span>Order Placed</span>
                    <span>Processing</span>
                    <span>Shipped</span>
                    <span>Delivered</span>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <User className="w-5 h-5 mr-2 text-blue-600" />
                      Customer Information
                    </h3>
                    <div className="space-y-2 text-gray-600">
                      <p className="font-medium">{order.customer.name}</p>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        <span>{order.customer.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2" />
                        <span>{order.customer.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                      Delivery Address
                    </h3>
                    <div className="text-gray-600">
                      <p>{order.customer.address}</p>
                      <p>{order.customer.city}, {order.customer.state} {order.customer.zipCode}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Package className="w-5 h-5 mr-2 text-blue-600" />
                      Order Summary
                    </h3>
                    <div className="space-y-2 text-gray-600">
                      <p>Items: {order.items.length}</p>
                      <p className="text-2xl font-bold text-gray-900">${order.total.toFixed(2)}</p>
                      {order.paymentMethod && (
                        <p className="text-sm">Payment: {order.paymentMethod}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            {order.tracking && (
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                  <Truck className="w-7 h-7 mr-3 text-blue-600" />
                  Tracking Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                      <span className="font-medium text-gray-700">Tracking Number</span>
                      <span className="font-bold text-gray-900">{order.tracking.trackingNumber}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                      <span className="font-medium text-gray-700">Carrier</span>
                      <span className="font-bold text-gray-900">{order.tracking.carrier}</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                      <span className="font-medium text-gray-700">Current Location</span>
                      <span className="font-bold text-gray-900">{order.tracking.currentLocation}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                      <span className="font-medium text-gray-700">Estimated Delivery</span>
                      <span className="font-bold text-gray-900">{new Date(order.tracking.estimatedDelivery).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  <div className="space-y-8">
                    {order.tracking.timeline.map((step: any, index: number) => (
                      <div key={index} className="relative flex items-start space-x-6">
                        <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${
                          step.completed 
                            ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' 
                            : 'bg-white border-4 border-gray-200 text-gray-400'
                        }`}>
                          {step.completed ? (
                            <CheckCircle className="w-8 h-8" />
                          ) : (
                            <Clock className="w-8 h-8" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`p-6 rounded-xl shadow-md ${
                            step.completed ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <h4 className={`text-lg font-semibold ${
                                step.completed ? 'text-green-900' : 'text-gray-500'
                              }`}>
                                {step.status}
                              </h4>
                              {step.date && (
                                <div className="flex items-center text-sm text-gray-600">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  <span>{new Date(step.date).toLocaleDateString()}</span>
                                </div>
                              )}
                            </div>
                            {step.location && (
                              <div className="flex items-center text-sm text-gray-600">
                                <MapPin className="w-4 h-4 mr-1" />
                                <span>{step.location}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Order Items</h3>
              <div className="space-y-4">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center space-x-6 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg shadow-md"
                    />
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                      <p className="text-gray-600">Price: ${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : trackingInput && searchedOrder === null && !showUserOrders ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Order Not Found</h3>
            <p className="text-gray-600 mb-8">
              We couldn't find an order with the provided details. Please check your order information and try again, or try searching with your email or phone number.
            </p>
            <button
              onClick={() => {
                setTrackingInput('');
                setSearchedOrder(null);
                setEmailInput('');
                setPhoneInput('');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default OrderTrackingPage;