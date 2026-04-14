import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Clock, 
  Bike, 
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const OrderTracking: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        if (!id) return;
        const data = await api.orders.getById(id);
        setOrder(data);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
    const interval = setInterval(fetchOrder, 3000); // Poll every 3 seconds for demo
    return () => clearInterval(interval);
  }, [id]);

  const status = order?.status || 'pending';

  const steps = [
    { id: 'pending', label: 'Order Placed', icon: ShoppingBag },
    { id: 'confirmed', label: 'Confirmed', icon: CheckCircle2 },
    { id: 'preparing', label: 'Preparing', icon: Clock },
    { id: 'ready', label: 'Ready', icon: CheckCircle2 },
    { id: 'out_for_delivery', label: 'Out for Delivery', icon: Bike },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === status);

  const riderInfo = order?.rider_id ? {
    name: order.rider_id.name,
    phone: order.rider_id.phone,
    vehicle: 'Delivery Vehicle',
    rating: 4.9
  } : null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/customer/dashboard')}>
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Track Order</h1>
          <p className="text-sm text-gray-500">Order ID: {id || 'ORD-8829'}</p>
        </div>
      </div>

      {/* Progress Map View Placeholder */}
      <Card className="h-64 bg-slate-100 flex items-center justify-center relative overflow-hidden group">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800')] bg-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"></div>
         <div className="relative z-10 bg-white/90 backdrop-blur-sm p-4 rounded-3xl shadow-2xl flex flex-col items-center">
            <div className="h-10 w-10 bg-orange-600 rounded-full flex items-center justify-center text-white animate-bounce shadow-xl">
               <Bike size={20} />
            </div>
            <p className="text-xs font-bold mt-2">Rider is near you!</p>
         </div>
      </Card>

      {/* Status Timeline */}
      <Card className="p-8">
        <div className="space-y-8">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            
            return (
              <div key={step.id} className="flex gap-4 relative">
                {index !== steps.length - 1 && (
                  <div className={`absolute left-5 top-10 w-0.5 h-8 ${isCompleted ? 'bg-orange-600' : 'bg-gray-100'}`} />
                )}
                <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 z-10 ${
                  isCompleted ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-400'
                } ${isCurrent ? 'ring-4 ring-orange-100' : ''}`}>
                  <step.icon size={20} />
                </div>
                <div className="flex-1 pt-2">
                  <p className={`font-bold ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                  {isCurrent && <p className="text-xs text-orange-600 font-medium">Your delicious food is being prepared...</p>}
                </div>
                {isCompleted && !isCurrent && <CheckCircle2 size={16} className="text-green-500 mt-2" />}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Rider Information */}
      {currentStepIndex >= 4 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-6 border-2 border-orange-100 bg-orange-50/30">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Delivery Hero</h2>
              <div className="flex items-center gap-1 text-sm font-bold text-orange-600">
                ⭐ {riderInfo.rating}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-gray-400 border border-orange-100">
                <Bike size={28} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">{riderInfo.name}</p>
                <p className="text-sm text-gray-500">{riderInfo.vehicle}</p>
              </div>
              <a 
                href={`tel:${riderInfo.phone}`}
                className="h-12 w-12 bg-green-500 text-white rounded-2xl flex items-center justify-center hover:bg-green-600 transition-all shadow-lg shadow-green-100 active:scale-95"
              >
                <Phone size={20} />
              </a>
            </div>
          </Card>
        </motion.div>
      )}

      <div className="text-center text-xs text-gray-400">
        Estimated Delivery: 25 - 35 mins
      </div>
    </div>
  );
};
