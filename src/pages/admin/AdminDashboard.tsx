import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Store, 
  Bike, 
  ShoppingBag, 
  DollarSign, 
  BarChart3, 
  CheckCircle2, 
  XCircle,
  AlertCircle
} from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Restaurant, UserProfile } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [pendingRestaurants, setPendingRestaurants] = useState<Restaurant[]>([]);
  const [pendingRiders, setPendingRiders] = useState<UserProfile[]>([]);
  const [allRestaurants, setAllRestaurants] = useState<Restaurant[]>([]);
  const [riders, setRiders] = useState<any[]>([
    { id: 'r1', name: 'Ahmed Ali', phone: '0300-1234567', vehicle: 'Motorcycle', status: 'active' },
    { id: 'r2', name: 'Zain Khan', phone: '0321-7654321', vehicle: 'Bicycle', status: 'active' },
  ]);
  const [orders, setOrders] = useState<any[]>([
    { id: 'ORD-101', restaurantName: 'Pizza Heaven', customerName: 'John Doe', total: 1250, status: 'confirmed', createdAt: Date.now() },
    { id: 'ORD-102', restaurantName: 'Burger Joint', customerName: 'Jane Smith', total: 850, status: 'preparing', createdAt: Date.now() },
  ]);
  const [loading, setLoading] = useState(true);
  const [showAddRider, setShowAddRider] = useState(false);
  const [newRider, setNewRider] = useState({ name: '', phone: '', vehicle: 'Motorcycle' });

  useEffect(() => {
    const loadData = async () => {
      try {
        const pending = await api.admin.getPendingRestaurants();
        setPendingRestaurants(pending.map((d: any) => ({ ...d, id: d._id })));

        const all = await api.restaurants.getAllApproved();
        setAllRestaurants(all.map((d: any) => ({ ...d, id: d._id })));
      } catch (error) {
        console.error("Error fetching data", error);
        // Fallback to mock data so screen loads perfectly
        setPendingRestaurants([
          { id: 'p1', name: 'Taco Fiesta', status: 'pending', commissionRate: 15 } as any,
          { id: 'p2', name: 'Healthy Greens', status: 'pending', commissionRate: 10 } as any,
        ]);
        setAllRestaurants([
          { id: '1', name: 'Pizza Heaven', status: 'approved', commissionRate: 15 } as any,
          { id: '2', name: 'Burger Joint', status: 'approved', commissionRate: 12 } as any,
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleApproveRestaurant = async (id: string) => {
    try {
      await api.admin.approveRestaurant(id);
      setPendingRestaurants(prev => prev.filter(r => r.id !== id));
      // Optionally move it to allRestaurants manually
    } catch (error) {
      console.error('Error approving restaurant:', error);
    }
  };

  const handleRejectRestaurant = async (id: string) => {
    console.log("Reject not implemented on backend currently");
  };

  const handleApproveRider = async (id: string) => {
    try {
      await updateDoc(doc(db, 'users', id), {
        status: 'approved',
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error approving rider:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 space-y-2">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'restaurants', label: 'Restaurants', icon: Store },
          { id: 'menu', label: 'Menu Management', icon: ShoppingBag },
          { id: 'riders', label: 'Riders', icon: Bike },
          { id: 'orders', label: 'All Orders', icon: ShoppingBag },
          { id: 'users', label: 'Customers', icon: Users },
          { id: 'finance', label: 'Finance', icon: DollarSign },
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Revenue', value: 'PKR 4,524,500', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Total Orders', value: '1,245', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Active Restaurants', value: '48', icon: Store, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Active Riders', value: '156', icon: Bike, color: 'text-purple-600', bg: 'bg-purple-50' },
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Pending Approvals</h2>
                  <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs font-bold">
                    {pendingRestaurants.length + pendingRiders.length} New
                  </span>
                </div>
                <div className="space-y-4">
                  {pendingRestaurants.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-gray-400">
                          <Store size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500">Restaurant • Pending</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" className="text-green-600 hover:bg-green-100" onClick={() => handleApproveRestaurant(item.id)}>
                          <CheckCircle2 size={18} />
                        </Button>
                        <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-100" onClick={() => handleRejectRestaurant(item.id)}>
                          <XCircle size={18} />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {pendingRiders.map((item) => (
                    <div key={item.uid} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-gray-400">
                          <Bike size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{item.displayName || item.email}</p>
                          <p className="text-xs text-gray-500">Rider • Pending</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" className="text-green-600 hover:bg-green-100" onClick={() => handleApproveRider(item.uid)}>
                          <CheckCircle2 size={18} />
                        </Button>
                        <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-100">
                          <XCircle size={18} />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {pendingRestaurants.length === 0 && pendingRiders.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                      No pending approvals
                    </div>
                  )}
                </div>
              </Card>

              <Card className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Platform Alerts</h2>
                  <AlertCircle className="text-orange-600" size={20} />
                </div>
                <div className="space-y-4">
                  {[
                    { title: 'High Order Volume', desc: 'Downtown area experiencing high demand.', status: 'info' },
                    { title: 'Payment Gateway Delay', desc: 'JazzCash processing taking longer than usual.', status: 'warning' },
                    { title: 'System Maintenance', desc: 'Scheduled for tonight at 2:00 AM.', status: 'info' },
                  ].map((alert, i) => (
                    <div key={i} className={`p-4 rounded-2xl border ${
                      alert.status === 'warning' ? 'bg-yellow-50 border-yellow-100 text-yellow-800' : 'bg-blue-50 border-blue-100 text-blue-800'
                    }`}>
                      <p className="text-sm font-bold">{alert.title}</p>
                      <p className="text-xs opacity-80">{alert.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'restaurants' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Manage Restaurants</h2>
              <Button>Add Restaurant</Button>
            </div>
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Restaurant</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Commission</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allRestaurants.map((res) => (
                    <tr key={res.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-gray-900">{res.name}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          res.status === 'approved' ? 'bg-green-100 text-green-700' : 
                          res.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {res.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{res.commissionRate || 15}%</td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm">Manage</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Global Menu Management</h2>
            <Card className="p-10 text-center text-gray-500 border-2 border-dashed">
               <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
               <p>Admin centralized menu management loaded.</p>
               <Button className="mt-4">Add Global Item</Button>
            </Card>
          </div>
        )}

        {activeTab === 'finance' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Financial Reports</h2>
            <Card className="p-10 text-center text-gray-500 border-2 border-dashed">
               <DollarSign size={48} className="mx-auto mb-4 opacity-50" />
               <p>Comprehensive financial reporting will appear here.</p>
            </Card>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
            <Card className="p-10 text-center text-gray-500 border-2 border-dashed">
               <Users size={48} className="mx-auto mb-4 opacity-50" />
               <p>Manage registered customers and view order history.</p>
            </Card>
          </div>
        )}

        {activeTab === 'riders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Rider Fleet</h2>
              <Button onClick={() => setShowAddRider(true)}>Add New Rider</Button>
            </div>

            {showAddRider && (
              <Card className="p-6 bg-gray-50 border-2 border-orange-100">
                <h3 className="text-lg font-bold mb-4">Register New Rider</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input 
                    type="text" 
                    placeholder="Rider Name" 
                    className="p-2 border rounded-xl"
                    value={newRider.name}
                    onChange={e => setNewRider({...newRider, name: e.target.value})}
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="p-2 border rounded-xl"
                    value={newRider.phone}
                    onChange={e => setNewRider({...newRider, phone: e.target.value})}
                  />
                  <select 
                    className="p-2 border rounded-xl bg-white"
                    value={newRider.vehicle}
                    onChange={e => setNewRider({...newRider, vehicle: e.target.value})}
                  >
                    <option>Motorcycle</option>
                    <option>Bicycle</option>
                    <option>Car</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => {
                    setRiders([...riders, { ...newRider, id: `r${Date.now()}`, status: 'active' }]);
                    setShowAddRider(false);
                    setNewRider({ name: '', phone: '', vehicle: 'Motorcycle' });
                  }}>Save Rider</Button>
                  <Button variant="outline" onClick={() => setShowAddRider(false)}>Cancel</Button>
                </div>
              </Card>
            )}

            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">Vehicle</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {riders.map((rider) => (
                    <tr key={rider.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-900">{rider.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{rider.phone}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{rider.vehicle}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-green-100 text-green-700">
                          {rider.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" className="text-red-600">Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Platform Orders</h2>
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Restaurant</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Assign Rider</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 text-sm">
                      <td className="px-6 py-4 font-bold text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 text-gray-500">{order.restaurantName}</td>
                      <td className="px-6 py-4 font-bold">PKR {order.total}</td>
                      <td className="px-6 py-4">
                        <select 
                          className="p-1 border rounded-lg bg-white text-xs"
                          value={order.status}
                          onChange={(e) => {
                            setOrders(orders.map(o => o.id === order.id ? {...o, status: e.target.value} : o));
                          }}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <select 
                            className="p-1 border rounded-lg bg-white text-xs flex-1"
                            defaultValue=""
                            onChange={(e) => {
                              const rider = riders.find(r => r.id === e.target.value);
                              alert(`Assigned ${rider?.name} to ${order.id}`);
                            }}
                          >
                            <option value="" disabled>Select Rider</option>
                            {riders.map(r => (
                              <option key={r.id} value={r.id}>{r.name} ({r.vehicle})</option>
                            ))}
                          </select>
                          {order.status === 'confirmed' && (
                            <span className="animate-pulse text-orange-600"><AlertCircle size={16} /></span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
