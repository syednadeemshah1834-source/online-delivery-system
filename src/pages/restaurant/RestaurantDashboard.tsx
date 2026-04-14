import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  ClipboardList, 
  Settings, 
  TrendingUp, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Plus
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Order, MenuItem, Restaurant } from '../../types';

export const RestaurantDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [riders, setRiders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({ 
    name: '', 
    category: 'Main Course', 
    price: 0, 
    description: '', 
    image_url: '', 
    available: true 
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem({ ...newItem, image_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.image_url) {
      alert("Item image is mandatory!");
      return;
    }
    
    try {
      if (!restaurant) return;
      
      const itemData = {
        restaurant_id: restaurant.id,
        name: newItem.name,
        description: newItem.description,
        category: newItem.category,
        price: Number(newItem.price),
        image_url: newItem.image_url,
        is_available: newItem.available
      };
      
      const addedItem = await api.menu.addItem(itemData);
      setMenu([...menu, { ...addedItem, imageUrl: addedItem.image_url, available: addedItem.is_available }]);
      setShowAddItem(false);
      setNewItem({ 
        name: '', 
        category: 'Main Course', 
        price: 0, 
        description: '', 
        image_url: '', 
        available: true 
      });
    } catch (error) {
      console.error('Error adding menu item:', error);
      alert('Failed to add item');
    }
  };

  useEffect(() => {
    if (!user) return;

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        
        // 1. Fetch Restaurant Profile
        let restaurantData: any = null;
        if (user.restaurant_id) {
          restaurantData = await api.restaurants.getById(user.restaurant_id);
          setRestaurant(restaurantData);
        }

        if (restaurantData) {
          // 2. Fetch Menu
          const menuData = await api.restaurants.getMenu(restaurantData.id);
          setMenu(menuData.map((m: any) => ({
            ...m,
            imageUrl: m.image_url,
            available: m.is_available
          })));

          // 3. Fetch Orders
          const ordersData = await api.orders.getByRestaurant(restaurantData.id);
          setOrders(ordersData);

          // 4. Fetch Riders
          const ridersData = await api.restaurants.getRiders();
          setRiders(ridersData);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [user]);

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
        <h2 className="text-2xl font-bold text-gray-900">Restaurant profile not found</h2>
        <p className="text-gray-500 mt-2">Please complete your restaurant profile in settings.</p>
        <Button onClick={() => setActiveTab('settings')} className="mt-4">Go to Settings</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 space-y-2">
        <div className="px-4 py-6 mb-4 bg-white rounded-3xl border border-orange-100 shadow-sm">
           <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Managing</h2>
           <p className="text-xl font-bold text-orange-600 truncate">{restaurant.name}</p>
        </div>
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'orders', label: 'Orders', icon: ClipboardList },
          { id: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
          { id: 'settings', label: 'Restaurant Settings', icon: Settings },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
              activeTab === item.id
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-200'
                : 'text-gray-500 hover:bg-white hover:text-gray-900'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "Today's Revenue", value: 'PKR 124,500', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Active Orders', value: '12', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Avg. Prep Time', value: '18 min', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
              ].map((stat, i) => (
                <Card key={i} className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Recent Orders</h2>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                        <ShoppingBag size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">{order.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {order.status}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            order.payment_method === 'cod' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {order.payment_method === 'cod' ? 'COD' : 'ONLINE PAID'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">{order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-gray-900">PKR {order.total.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <select 
                          className="p-1 border rounded-lg bg-white text-xs w-32"
                          value={order.rider_id || ''}
                          onChange={async (e) => {
                            try {
                              await api.orders.assignRider(order.id, e.target.value);
                              setOrders(orders.map(o => o.id === order.id ? {...o, rider_id: e.target.value} : o));
                            } catch (err) {
                              alert('Failed to assign rider');
                            }
                          }}
                        >
                          <option value="">Assign Rider</option>
                          {riders.map(r => (
                            <option key={r._id} value={r._id}>{r.name}</option>
                          ))}
                        </select>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="text-green-600 hover:bg-green-50 flex-1"
                            onClick={async () => {
                              const newStatus = order.status === 'pending' ? 'confirmed' : 'preparing';
                              await api.orders.updateStatus(order.id, newStatus);
                              setOrders(orders.map(o => o.id === order.id ? {...o, status: newStatus} : o));
                            }}
                          >
                            Accept
                          </Button>
                          <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50">
                            <XCircle size={20} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
                {orders.length === 0 && (
                  <div className="text-center py-10 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <p className="text-gray-500">No orders yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Menu Items</h2>
              <Button onClick={() => setShowAddItem(true)}>
                <Plus size={20} className="mr-2" /> Add New Item
              </Button>
            </div>
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Item</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {menu.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{item.category}</td>
                      <td className="px-6 py-4 text-sm font-bold text-orange-600">PKR {item.price.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {item.available ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </td>
                    </tr>
                  ))}
                  {menu.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                        No menu items found. Add your first item!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {showAddItem && (
                <div className="p-6 border-t border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-bold mb-4">Add New Menu Item</h3>
                  <form onSubmit={handleAddItem} className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                      <input type="text" required value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full p-2 border rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <input type="text" required value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="w-full p-2 border rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (PKR)</label>
                        <input type="number" required value={newItem.price} onChange={e => setNewItem({...newItem, price: Number(e.target.value)})} className="w-full p-2 border rounded-xl" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full p-2 border rounded-xl bg-white">
                          <option>Starter</option>
                          <option>Main Course</option>
                          <option>Dessert</option>
                          <option>Beverage</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item Image (Upload from Device)</label>
                      <input 
                        type="file" 
                        accept="image/*" 
                        required 
                        onChange={handleImageUpload} 
                        className="w-full p-2 border rounded-xl bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" 
                      />
                      {newItem.image_url && (
                        <div className="mt-2 h-20 w-20 rounded-xl overflow-hidden border">
                          <img src={newItem.image_url} alt="Preview" className="h-full w-full object-cover" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                       <input type="checkbox" id="available" checked={newItem.available} onChange={e => setNewItem({...newItem, available: e.target.checked})} className="rounded text-orange-600 focus:ring-orange-500" />
                       <label htmlFor="available" className="text-sm font-medium text-gray-700">Available In Stock</label>
                    </div>
                    <div className="flex gap-2">
                       <Button type="submit">Save Item</Button>
                       <Button type="button" variant="outline" onClick={() => setShowAddItem(false)}>Cancel</Button>
                    </div>
                  </form>
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">All Orders</h2>
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Items</th>
                    <th className="px-6 py-4">Total (PKR)</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{order.total.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900">Restaurant Settings</h2>
            <Card className="space-y-6">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant Name</label>
                 <input type="text" defaultValue={restaurant.name} className="w-full p-2 border rounded-xl" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                 <input type="text" defaultValue={restaurant.address} className="w-full p-2 border rounded-xl" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Time Estimate</label>
                 <input type="text" defaultValue={restaurant.deliveryTime} className="w-full p-2 border rounded-xl" />
               </div>
               <Button onClick={() => alert("Settings Updated Successfully!")}>Save Changes</Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
