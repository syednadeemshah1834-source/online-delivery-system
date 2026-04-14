import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { api } from '../../services/api';

export const RegisterRestaurantPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    owner_name: '',
    owner_email: '',
    phone: '',
    address: '',
    city: '',
    cuisine_type: '',
    logo_url: '',
    operating_hours: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.restaurants.register(formData);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Failed to register restaurant.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4 text-center">
        <Card className="p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Registration Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Your restaurant registration has been submitted and is pending admin approval. 
            You will be notified once you are approved.
          </p>
          <Button onClick={() => navigate('/login')} className="w-full">
            Go to Login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Card className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">Register Your Restaurant</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Restaurant Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <Input label="Owner Name" required value={formData.owner_name} onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })} />
            <Input type="email" label="Owner Email" required value={formData.owner_email} onChange={(e) => setFormData({ ...formData, owner_email: e.target.value })} />
            <Input type="tel" label="Phone Number" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="City" required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
              <Input label="Cuisine Type" placeholder="Fast Food, Desi, etc." required value={formData.cuisine_type} onChange={(e) => setFormData({ ...formData, cuisine_type: e.target.value })} />
            </div>
            <Input label="Address" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Restaurant Logo (Upload from Device)</label>
              <input 
                type="file" 
                accept="image/*" 
                required 
                onChange={handleLogoUpload} 
                className="w-full p-2 border rounded-xl bg-white file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" 
              />
              {formData.logo_url && (
                <div className="mt-2 h-16 w-16 rounded-xl overflow-hidden border">
                  <img src={formData.logo_url} alt="Logo Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
            <Input label="Operating Hours (e.g., 9AM - 10PM)" required value={formData.operating_hours} onChange={(e) => setFormData({ ...formData, operating_hours: e.target.value })} />
            <Input type="password" label="Account Password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
            <Button type="submit" className="w-full mt-4" isLoading={isLoading}>Submit Registration</Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};
