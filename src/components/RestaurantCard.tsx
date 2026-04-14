import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, MapPin } from 'lucide-react';
import { Card } from './ui/Card';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const navigate = useNavigate();

  return (
    <Card 
      hoverable 
      className="overflow-hidden p-0 cursor-pointer group"
      onClick={() => navigate(`/customer/restaurant/${restaurant.id}`)}
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={restaurant.logoUrl} 
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold">{restaurant.rating}</span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 text-xs font-medium">
            <Clock size={14} />
            <span>25-35 min</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 line-clamp-1 mb-4">
          {restaurant.categories.join(' • ')}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1 text-gray-400">
            <MapPin size={14} />
            <span className="text-xs">{restaurant.address.split(',')[0]}</span>
          </div>
          <div className="text-xs font-bold text-gray-900">
            Min. ${restaurant.minOrder}
          </div>
        </div>
      </div>
    </Card>
  );
};
