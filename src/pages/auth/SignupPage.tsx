import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight, User, Mail, Lock, Phone } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';

export const SignupPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'customer' as 'customer' | 'restaurant' | 'admin',
  });
  const [selectedShopId, setSelectedShopId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup, user } = useAuth();
  const navigate = useNavigate();

  // Predefined shops for the demo selection
  const SHOPS = [
    { id: 'res-1', name: 'Burger King' },
    { id: 'res-2', name: 'Pizza Hut' },
    { id: 'res-3', name: 'Sushi Zen' }
  ];

  useEffect(() => {
    if (user) {
      navigate(`/${user.role}/dashboard`, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Pass the selected shop ID along with the registration data
      await signup({ ...formData, restaurant_id: selectedShopId });
    } catch (error) {
      console.error(error);
      alert('Signup failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="mb-4 text-center">
          <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-full border border-green-200 shadow-sm">
            ⚡ Universal Access: ON
          </span>
        </div>
        <Card className="p-8">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="h-16 w-16 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-200 mb-4">
              <ShoppingBag size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Create account</h1>
            <p className="text-gray-500 mt-2">Join instantly with any credentials</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex p-1 bg-gray-100 rounded-2xl mb-4">
              {(['customer', 'restaurant', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setFormData({ ...formData, role: r })}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all capitalize ${formData.role === r ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <Input
              label="Full Name"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            {formData.role === 'restaurant' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-2"
              >
                <label className="text-sm font-bold text-gray-700">Select Shop to Manage</label>
                <select 
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-medium text-gray-700"
                  value={selectedShopId}
                  onChange={(e) => setSelectedShopId(e.target.value)}
                  required
                >
                  <option value="">Choose a Restaurant...</option>
                  {SHOPS.map(shop => (
                    <option key={shop.id} value={shop.id}>{shop.name}</option>
                  ))}
                </select>
              </motion.div>
            )}

            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter any password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />

            <div className="pt-4">
              <Button type="submit" className="w-full h-12 text-lg" isLoading={isLoading}>
                Create Account <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-orange-600 font-bold hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
