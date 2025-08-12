import React, { createContext, useContext, useState, useEffect } from 'react';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod?: string;
  tracking?: {
    trackingNumber: string;
    carrier: string;
    estimatedDelivery: string;
    currentLocation: string;
    timeline: {
      status: string;
      date: string;
      completed: boolean;
      location?: string;
    }[];
  };
  canCancel: boolean;
  cancelDeadline: string;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (orderData: any) => string;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  cancelOrder: (orderId: string) => boolean;
  getOrderById: (orderId: string) => Order | undefined;
  getUserOrders: (userEmail: string) => Order[];
  getAllOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

const generateTrackingInfo = (status: Order['status']) => {
  const carriers = ['FedEx', 'UPS', 'DHL', 'USPS'];
  const trackingNumber = `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const carrier = carriers[Math.floor(Math.random() * carriers.length)];
  
  const baseTimeline = [
    { status: 'Order Placed', date: new Date().toISOString().split('T')[0], completed: true, location: 'Online' },
    { status: 'Processing', date: new Date().toISOString().split('T')[0], completed: status !== 'pending', location: 'Warehouse' },
    { status: 'Shipped', date: '', completed: false, location: 'In Transit' },
    { status: 'Out for Delivery', date: '', completed: false, location: 'Local Facility' },
    { status: 'Delivered', date: '', completed: false, location: 'Customer Address' }
  ];

  // Update timeline based on current status
  if (status === 'shipped') {
    baseTimeline[2].completed = true;
    baseTimeline[2].date = new Date().toISOString().split('T')[0];
  } else if (status === 'delivered') {
    baseTimeline[2].completed = true;
    baseTimeline[2].date = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    baseTimeline[3].completed = true;
    baseTimeline[3].date = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    baseTimeline[4].completed = true;
    baseTimeline[4].date = new Date().toISOString().split('T')[0];
  }

  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const currentLocation = status === 'delivered' ? 'Delivered' : 
                         status === 'shipped' ? 'In Transit' : 
                         status === 'processing' ? 'Processing at Warehouse' : 'Order Received';

  return {
    trackingNumber,
    carrier,
    estimatedDelivery,
    currentLocation,
    timeline: baseTimeline
  };
};

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData: any): string => {
    const orderNumber = `ORD-${Date.now()}`;
    const orderId = Date.now().toString();
    const orderDate = new Date().toISOString().split('T')[0];
    
    // Calculate cancel deadline (3 days from order date)
    const cancelDeadline = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const newOrder: Order = {
      id: orderId,
      orderNumber,
      date: orderDate,
      status: 'pending',
      total: orderData.total,
      items: orderData.items,
      paymentMethod: orderData.paymentMethod,
      customer: {
        name: `${orderData.firstName} ${orderData.lastName}`,
        email: orderData.email,
        phone: orderData.phone,
        address: orderData.address,
        city: orderData.city,
        state: orderData.state,
        zipCode: orderData.zipCode,
      },
      tracking: generateTrackingInfo('pending'),
      canCancel: true,
      cancelDeadline
    };

    setOrders(prev => [...prev, newOrder]);
    return orderNumber;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updatedOrder = { 
          ...order, 
          status,
          tracking: generateTrackingInfo(status)
        };
        
        // Update cancel eligibility
        if (status === 'delivered' || status === 'cancelled') {
          updatedOrder.canCancel = false;
        } else {
          const orderDate = new Date(order.date);
          const currentDate = new Date();
          const daysDiff = Math.ceil((currentDate.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
          updatedOrder.canCancel = daysDiff <= 3;
        }
        
        return updatedOrder;
      }
      return order;
    }));
  };

  const cancelOrder = (orderId: string): boolean => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return false;

    const orderDate = new Date(order.date);
    const currentDate = new Date();
    const daysDiff = Math.ceil((currentDate.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDiff <= 3 && order.status !== 'delivered' && order.status !== 'cancelled') {
      updateOrderStatus(orderId, 'cancelled');
      return true;
    }
    return false;
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find(order => order.id === orderId);
  };

  const getUserOrders = (userEmail: string): Order[] => {
    return orders.filter(order => order.customer.email === userEmail);
  };

  const getAllOrders = (): Order[] => {
    return orders;
  };

  const value = {
    orders,
    addOrder,
    updateOrderStatus,
    cancelOrder,
    getOrderById,
    getUserOrders,
    getAllOrders,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};