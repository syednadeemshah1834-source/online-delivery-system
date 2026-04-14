import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight, Mail, Lock } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'restaurant' | 'admin'>('customer');
  const [selectedShopId, setSelectedShopId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();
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
      // Universal Access: Pass credentials and selected shop (if any)
      await login({ email, password, role, restaurant_id: selectedShopId });
    } catch (error) {
      console.error(error);
      alert('Login failed.');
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
            <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
            <p className="text-gray-500 mt-2">Access any dashboard instantly</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex p-1 bg-gray-100 rounded-2xl mb-6">
              {(['customer', 'restaurant', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all capitalize ${role === r ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <Input
              label="Email Address"
              type="email"
              placeholder="any@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {role === 'restaurant' && (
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
              label="Password"
              type="password"
              placeholder="Any password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" className="w-full h-12 text-lg" isLoading={isLoading}>
              Enter {role.charAt(0).toUpperCase() + role.slice(1)} View <ArrowRight className="ml-2" size={20} />
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-orange-600 font-bold hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
