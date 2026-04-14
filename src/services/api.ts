import { Order, MenuItem, Restaurant } from '../types';

const API_BASE = 'http://localhost:5000/api';

// MOCK DATA for 3-Shop Specialization (Fallback for demo)
const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'res-1',
    name: 'Burger King',
    owner_email: 'bk@example.com',
    phone: '1234567890',
    address: '123 Fast Food Lane, NY',
    cuisine_type: 'Burgers',
    operating_hours: '10 AM - 10 PM',
    status: 'approved',
    description: 'Home of the Whopper! Flame-grilled burgers made your way.',
    logoUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    rating: 4.5,
    deliveryTime: '20-30 min',
    minOrder: 500,
    categories: ['Burgers', 'Chicken', 'Sides']
  },
  {
    id: 'res-2',
    name: 'Pizza Hut',
    owner_email: 'ph@example.com',
    phone: '0987654321',
    address: '456 Dough Road, Chicago',
    cuisine_type: 'Pizza',
    operating_hours: '11 AM - 11 PM',
    status: 'approved',
    description: 'Fresh dough, melting cheese, and your favorite toppings.',
    logoUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800',
    rating: 4.3,
    deliveryTime: '30-45 min',
    minOrder: 800,
    categories: ['Pizza', 'Sides', 'Dessert']
  },
  {
    id: 'res-3',
    name: 'Sushi Zen',
    owner_email: 'sz@example.com',
    phone: '5556667777',
    address: '789 Sakura Blvd, SF',
    cuisine_type: 'Sushi',
    operating_hours: '12 PM - 9 PM',
    status: 'approved',
    description: 'Authentic Japanese sushi crafted with the freshest catch.',
    logoUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800',
    rating: 4.8,
    deliveryTime: '25-40 min',
    minOrder: 1200,
    categories: ['Sushi', 'Rolls', 'Appetizer']
  }
];

const MOCK_MENUS: Record<string, MenuItem[]> = {
  'res-1': [
    { id: 'm1', name: 'Whopper Classic', description: '4oz flame-grilled beef, tomatoes, lettuce, mayo.', price: 1250, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', available: true },
    { id: 'm2', name: 'Bacon King', description: 'Double beef, triple bacon, American cheese.', price: 1550, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500', available: true },
    { id: 'm3', name: 'Onion Rings', description: 'Golden crispy rings.', price: 450, category: 'Sides', imageUrl: 'https://images.unsplash.com/photo-1639129938911-b1a3067adb04?w=500', available: true }
  ],
  'res-2': [
    { id: 'm4', name: 'Pepperoni Lovers', description: 'Double pepperoni and double cheese.', price: 1850, category: 'Pizza', imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', available: true },
    { id: 'm5', name: 'Veggies Supreme', description: 'Fresh veggies on a crispy crust.', price: 1650, category: 'Pizza', imageUrl: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500', available: true },
    { id: 'm6', name: 'Choco Lava Cake', description: 'Warm molten chocolate heart.', price: 650, category: 'Dessert', imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', available: true }
  ],
  'res-3': [
    { id: 'm7', name: 'Salmon Nigiri', description: 'Prime Atlantic salmon nigiri.', price: 2100, category: 'Sushi', imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500', available: true },
    { id: 'm8', name: 'California Roll', description: 'Crab, avocado, and cucumber.', price: 1450, category: 'Rolls', imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500', available: true },
    { id: 'm9', name: 'Miso Soup', description: 'Traditional soybean soup.', price: 350, category: 'Soup', imageUrl: 'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=500', available: true }
  ]
};

const getAuthHeaders = () => {
    const token = localStorage.getItem('fooddash_token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
};

const handleResponse = async (res: Response) => {
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || err.error || 'API Request Failed');
    }
    return res.json();
};

export const api = {
  auth: {
    login: async (credentials: any) => {
        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(credentials)
            });
            return handleResponse(res);
        } catch (err) {
            console.warn('Using mock login fallback');
            return { token: 'mock-token', user: { id: 'u1', name: credentials.email.split('@')[0], role: credentials.role, restaurant_id: credentials.restaurant_id } };
        }
    },
    signup: async (data: any) => {
        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data)
            });
            return handleResponse(res);
        } catch (err) {
            return { token: 'mock-token', user: { id: 'u1', name: data.name, role: data.role, restaurant_id: data.restaurant_id }};
        }
    },
    getMe: async () => {
        const res = await fetch(`${API_BASE}/auth/me`, { headers: getAuthHeaders() });
        return handleResponse(res);
    }
  },
  restaurants: {
    getAllApproved: async () => {
        try {
            const res = await fetch(`${API_BASE}/restaurants/approved`);
            const data = await handleResponse(res);
            return data.map((r: any) => ({ ...r, id: r._id, categories: r.cuisine_type ? [r.cuisine_type] : [] }));
        } catch (err) {
            return MOCK_RESTAURANTS;
        }
    },
    getById: async (id: string) => {
        try {
            const res = await fetch(`${API_BASE}/restaurants/${id}`);
            const data = await handleResponse(res);
            return { ...data, id: data._id, categories: [data.cuisine_type] };
        } catch (err) {
            return MOCK_RESTAURANTS.find(r => r.id === id) || MOCK_RESTAURANTS[0];
        }
    },
    getMenu: async (id: string) => {
        try {
            const res = await fetch(`${API_BASE}/restaurants/${id}/menu`);
            const data = await handleResponse(res);
            return data.map((m: any) => ({ ...m, id: m._id, imageUrl: m.image_url, available: m.is_available }));
        } catch (err) {
            return MOCK_MENUS[id] || MOCK_MENUS['res-1'];
        }
    },
    getRiders: async () => {
        try {
            const res = await fetch(`${API_BASE}/restaurants/riders`, { headers: getAuthHeaders() });
            return handleResponse(res);
        } catch (err) {
            return [{ _id: 'r1', name: 'Swift Rider' }, { _id: 'r2', name: 'Fast Rider' }];
        }
    }
  },
  menu: {
    addItem: async (data: any) => {
        const res = await fetch(`${API_BASE}/menu/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify(data)
        });
        return handleResponse(res);
    }
  },
  orders: {
    create: async (data: any) => {
        try {
            const res = await fetch(`${API_BASE}/orders`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
              body: JSON.stringify(data)
            });
            return handleResponse(res);
        } catch (err) {
            return { _id: `ord-${Date.now()}`, ...data, status: 'pending', createdAt: new Date().toISOString() };
        }
    },
    getByRestaurant: async (restaurantId: string) => {
        try {
            const res = await fetch(`${API_BASE}/orders/restaurant/${restaurantId}`, { headers: getAuthHeaders() });
            const data = await handleResponse(res);
            return data.map((o: any) => ({ ...o, id: o._id, total: o.total_amount }));
        } catch (err) {
            return []; // Fail silent for demo
        }
    },
    updateStatus: async (orderId: string, status: string) => {
        const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify({ status })
        });
        return handleResponse(res);
    },
    assignRider: async (orderId: string, riderId: string) => {
        const res = await fetch(`${API_BASE}/orders/${orderId}/assign-rider`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify({ rider_id: riderId })
        });
        return handleResponse(res);
    },
    getTracking: async (orderId: string) => {
        const res = await fetch(`${API_BASE}/orders/${orderId}/tracking`, { headers: getAuthHeaders() });
        return handleResponse(res);
    }
  }
};
