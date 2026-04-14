import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, MapPin, ChevronLeft, Plus, Minus, ShoppingBag } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useCart } from '../../context/CartContext';
import { MenuItem, Restaurant } from '../../types';

export const RestaurantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, items, total } = useCart();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (!id) return;

    const loadRestaurant = async () => {
      try {
        setLoading(true);
        const [resData, menuData] = await Promise.all([
          api.restaurants.getById(id),
          api.restaurants.getMenu(id)
        ]);
        
        setRestaurant(resData);
        setMenu(menuData.map((m: any) => ({
          ...m,
          imageUrl: m.image_url,
          available: m.is_available
        })));
      } catch (error) {
        console.error('Error loading restaurant detail:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRestaurant();
  }, [id]);

  const categories = ['All', ...new Set(menu.map((item) => item.category))];
  const filteredMenu = activeCategory === 'All' ? menu : menu.filter((item) => item.category === activeCategory);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-600 border-t-transparent" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">Restaurant not found</h2>
        <Button onClick={() => navigate('/customer/dashboard')} className="mt-4">Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors font-medium"
      >
        <ChevronLeft size={20} />
        Back to restaurants
      </button>

      <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden shadow-xl">
        <img 
          src={restaurant.logoUrl} 
          alt={restaurant.name}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">{restaurant.name}</h1>
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-white border border-white/30">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="font-bold">{restaurant.rating}</span>
            </div>
          </div>
          <p className="text-white/80 max-w-2xl mb-4 line-clamp-2">{restaurant.description}</p>
          <div className="flex flex-wrap gap-6 text-white/90 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-orange-400" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-orange-400" />
              <span>{restaurant.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-200'
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-orange-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredMenu.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="flex gap-4 p-4 hover:shadow-md transition-shadow">
                  <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden flex-shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mt-1">{item.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-lg font-bold text-orange-600">PKR {item.price}</span>
                      <Button 
                        size="sm" 
                        onClick={() => addItem({ itemId: item.id, name: item.name, price: item.price, quantity: 1 }, restaurant.id)}
                      >
                        <Plus size={18} className="mr-1" /> Add
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-96">
          <Card className="sticky top-24 p-6 space-y-6 border-2 border-orange-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ShoppingBag className="text-orange-600" /> Your Cart
              </h2>
              <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs font-bold">
                {items.length} items
              </span>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="text-4xl">🛒</div>
                <p className="text-gray-500 text-sm">Your cart is empty. Start adding some delicious food!</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 no-scrollbar">
                  {items.map((item) => (
                    <div key={item.itemId} className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-gray-900">{item.name}</h4>
                        <p className="text-xs text-gray-500">PKR {item.price} each</p>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                        <button className="text-gray-500 hover:text-orange-600"><Minus size={14} /></button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button className="text-gray-500 hover:text-orange-600"><Plus size={14} /></button>
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-16 text-right">
                        PKR {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-gray-100 space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>PKR {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Delivery Fee</span>
                    <span>PKR 150.00</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 pt-2">
                    <span>Total</span>
                    <span>PKR {(total + 150).toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full h-12 text-lg shadow-lg shadow-orange-200" onClick={() => navigate('/customer/checkout')}>
                  Checkout
                </Button>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
