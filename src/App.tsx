import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import DashboardPage from './pages/DashboardPage';
import InventoryPage from './pages/InventoryPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CategoriesPage from './pages/CategoriesPage';
import OffersPage from './pages/OffersPage';
import BillingPage from './pages/BillingPage';
import OrdersPage from './pages/OrdersPage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ProductProvider } from './contexts/ProductContext';
import { OrderProvider } from './contexts/OrderContext';
import { WishlistProvider } from './contexts/WishlistContext';
import WishlistPage from './pages/WishlistPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import OrderTrackingPage from './pages/OrderTrackingPage';

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:category" element={<ProductsPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/track-order/:orderId?" element={<OrderTrackingPage />} />
          <Route path="/track-order" element={<OrderTrackingPage />} />
          
          {/* Admin-only routes */}
          <Route 
            path="/dashboard" 
            element={user?.role === 'admin' ? <DashboardPage /> : <Navigate to="/" />} 
          />
          <Route 
            path="/inventory" 
            element={user?.role === 'admin' ? <InventoryPage /> : <Navigate to="/" />} 
          />
          <Route 
            path="/billing" 
            element={user?.role === 'admin' ? <BillingPage /> : <Navigate to="/" />} 
          />
          <Route 
            path="/admin/orders" 
            element={user?.role === 'admin' ? <AdminOrdersPage /> : <Navigate to="/" />} 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <OrderProvider>
          <WishlistProvider>
            <ProductProvider>
              <CartProvider>
                <AppContent />
              </CartProvider>
            </ProductProvider>
          </WishlistProvider>
        </OrderProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;