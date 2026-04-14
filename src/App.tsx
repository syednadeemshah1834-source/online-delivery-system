import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { RegisterRestaurantPage } from './pages/auth/RegisterRestaurantPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { RestaurantDetail } from './pages/customer/RestaurantDetail';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { OrderTracking } from './pages/customer/OrderTracking';
import { RestaurantDashboard } from './pages/restaurant/RestaurantDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProfilePage } from './pages/ProfilePage';

// Temporary placeholder components
const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {children}
    </main>
  </div>
);

const LandingPage = () => (
  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] p-4 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
        FoodDash
      </h1>
      <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
        The ultimate platform for food lovers, restaurant owners, and delivery heroes.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-10 py-4 bg-orange-600 text-white rounded-full font-bold text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 active:scale-95">
          Order Now
        </button>
        <button className="px-10 py-4 border-2 border-gray-200 bg-white text-gray-700 rounded-full font-bold text-lg hover:bg-gray-50 transition-all active:scale-95">
          Join as Partner
        </button>
      </div>
    </motion.div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-5xl">
      {[
        { title: 'Fast Delivery', desc: 'Get your food in under 30 minutes', icon: '🚀' },
        { title: 'Best Quality', desc: 'Partnered with top-rated restaurants', icon: '⭐' },
        { title: 'Live Tracking', desc: 'Track your order in real-time', icon: '📍' },
      ].map((feature, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.1 }}
          className="p-8 rounded-3xl bg-white shadow-sm border border-gray-100"
        >
          <div className="text-4xl mb-4">{feature.icon}</div>
          <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
          <p className="text-gray-500">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/register-restaurant" element={<RegisterRestaurantPage />} />
              
              {/* Customer Routes */}
              <Route 
                path="/customer/*" 
                element={
                  <ProtectedRoute allowedRoles={['customer']}>
                    <Routes>
                      <Route path="dashboard" element={<CustomerDashboard />} />
                      <Route path="restaurant/:id" element={<RestaurantDetail />} />
                      <Route path="checkout" element={<CheckoutPage />} />
                      <Route path="order-tracking/:id" element={<OrderTracking />} />
                      <Route path="profile" element={<ProfilePage />} />
                      <Route path="*" element={<Navigate to="dashboard" replace />} />
                    </Routes>
                  </ProtectedRoute>
                } 
              />
              
              {/* Restaurant Routes */}
              <Route 
                path="/restaurant/*" 
                element={
                  <ProtectedRoute allowedRoles={['restaurant']}>
                    <Routes>
                      <Route path="dashboard" element={<RestaurantDashboard />} />
                      <Route path="profile" element={<ProfilePage />} />
                      <Route path="*" element={<Navigate to="dashboard" replace />} />
                    </Routes>
                  </ProtectedRoute>
                } 
              />
              

              
              {/* Admin Routes */}
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <Routes>
                      <Route path="dashboard" element={<AdminDashboard />} />
                      <Route path="profile" element={<ProfilePage />} />
                      <Route path="*" element={<Navigate to="dashboard" replace />} />
                    </Routes>
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
