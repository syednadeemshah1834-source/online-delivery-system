import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, CreditCard, Wallet, Banknote, ArrowRight, ShoppingBag } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useCart } from '../../context/CartContext';
import { api } from '../../services/api';

export const CheckoutPage: React.FC = () => {
  const { items, total, clearCart, restaurantId } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!address) return alert("Please enter a delivery address.");
    if (!phone) return alert("Please enter a contact number.");
    
    setIsLoading(true);
    try {
      const order = await api.orders.create({
        restaurant_id: restaurantId,
        items: items.map(i => ({
          menu_item_id: i.itemId,
          name: i.name,
          quantity: i.quantity,
          price: i.price
        })),
        total_amount: total + 150, // Including delivery fee
        delivery_address: address,
        payment_method: paymentMethod
      });
      
      clearCart();
      navigate(`/customer/order-tracking/${order._id}`);
    } catch (error) {
      console.error(error);
      alert('Failed to place order.');
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="text-6xl">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500">Add some items before checking out.</p>
        <Button onClick={() => navigate('/customer/dashboard')}>Browse Restaurants</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <Card className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <MapPin className="text-orange-600" /> Delivery Address
          </h2>
          <div className="space-y-4">
            <Input 
              label="Street Address" 
              placeholder="123 Main St, Apt 4B" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Input 
              label="Contact Number" 
              placeholder="e.g., 0300-1234567" 
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input label="City" placeholder="New York" />
              <Input label="Zip Code" placeholder="10001" />
            </div>
          </div>
        </Card>

        <Card className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <CreditCard className="text-orange-600" /> Payment Method
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setPaymentMethod('cod')}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                paymentMethod === 'cod' ? 'border-orange-600 bg-orange-50' : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                paymentMethod === 'cod' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                <Banknote size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Cash on Delivery</p>
                <p className="text-xs text-gray-500">Pay when you receive</p>
              </div>
            </button>

            <button
              onClick={() => setPaymentMethod('online')}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                paymentMethod === 'online' ? 'border-orange-600 bg-orange-50' : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                paymentMethod === 'online' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                <Wallet size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Online Payment</p>
                <p className="text-xs text-gray-500">JazzCash / EasyPaisa / Card</p>
              </div>
            </button>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="p-6 space-y-6 border-2 border-orange-100">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="text-orange-600" /> Order Summary
          </h2>
          
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.itemId} className="flex justify-between text-sm">
                <span className="text-gray-600">{item.quantity}x {item.name}</span>
                <span className="font-bold text-gray-900">PKR {(item.price * item.quantity).toFixed(2)}</span>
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

          <Button 
            className="w-full h-14 text-xl font-bold shadow-lg shadow-orange-200" 
            onClick={handlePlaceOrder}
            isLoading={isLoading}
          >
            Place Order <ArrowRight className="ml-2" />
          </Button>
        </Card>
      </div>
    </div>
  );
};
