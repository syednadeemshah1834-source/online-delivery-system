import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Camera, Save, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <Button variant="ghost" className="text-red-600 hover:bg-red-50" onClick={logout}>
          <LogOut className="mr-2" size={18} /> Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="h-32 w-32 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-4xl font-bold border-4 border-white shadow-lg">
              {user.displayName?.[0] || user.email[0].toUpperCase()}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-gray-100 text-gray-500 hover:text-orange-600 transition-colors">
              <Camera size={18} />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.displayName || 'User'}</h2>
            <p className="text-sm text-gray-500 capitalize">{user.role}</p>
          </div>
          <div className="w-full pt-4 border-t border-gray-100">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Member since</span>
              <span className="font-medium">April 2026</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status</span>
              <span className="text-green-600 font-bold">Active</span>
            </div>
          </div>
        </Card>

        <Card className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
            <Button 
              variant={isEditing ? 'primary' : 'outline'} 
              size="sm" 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              isLoading={isLoading}
            >
              {isEditing ? <><Save className="mr-2" size={16} /> Save Changes</> : 'Edit Profile'}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input 
              label="Full Name" 
              defaultValue={user.displayName} 
              disabled={!isEditing}
              icon={<User size={18} />}
            />
            <Input 
              label="Email Address" 
              defaultValue={user.email} 
              disabled={true}
              icon={<Mail size={18} />}
            />
            <Input 
              label="Phone Number" 
              placeholder="+92 300 1234567" 
              disabled={!isEditing}
              icon={<Phone size={18} />}
            />
            <Input 
              label="Location" 
              placeholder="Lahore, Pakistan" 
              disabled={!isEditing}
              icon={<MapPin size={18} />}
            />
          </div>

          {user.role === 'restaurant' && (
            <div className="pt-6 border-t border-gray-100 space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Restaurant Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="Restaurant Name" placeholder="My Awesome Pizza" disabled={!isEditing} />
                <Input label="Commission Rate" value="15%" disabled={true} />
              </div>
            </div>
          )}

          {user.role === 'rider' && (
            <div className="pt-6 border-t border-gray-100 space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Rider Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="Vehicle Type" placeholder="Motorcycle" disabled={!isEditing} />
                <Input label="License Number" placeholder="ABC-123" disabled={!isEditing} />
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
