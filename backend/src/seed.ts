import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant';
import User from './models/User';
import MenuItem from './models/MenuItem';
import bcrypt from 'bcryptjs';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Restaurant.deleteMany({});
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('Cleared existing data.');

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash('password123', salt);

    // 1. Create exactly 3 Restaurants
    const restaurants = await Restaurant.insertMany([
      {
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
        minOrder: 500
      },
      {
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
        minOrder: 800
      },
      {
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
        minOrder: 1200
      }
    ]);

    // 2. Create Users (Owners, Customer, Riders)
    await User.insertMany([
      { name: 'BK Admin', email: 'bk@example.com', password_hash, phone: '1112223333', role: 'restaurant', restaurant_id: restaurants[0]._id },
      { name: 'PH Admin', email: 'ph@example.com', password_hash, phone: '4445556666', role: 'restaurant', restaurant_id: restaurants[1]._id },
      { name: 'SZ Admin', email: 'sz@example.com', password_hash, phone: '7778889999', role: 'restaurant', restaurant_id: restaurants[2]._id },
      { name: 'John Customer', email: 'customer@example.com', password_hash, phone: '1231231234', role: 'customer' },
      { name: 'Swift Rider', email: 'rider1@example.com', password_hash, phone: '03001234567', role: 'rider' }
    ]);

    // 3. Create Unique Menu Items for each shop
    const menuItems = [
      // Burger King Items
      { restaurant_id: restaurants[0]._id, name: 'Whopper Classic', description: '4oz flame-grilled beef, tomatoes, lettuce, mayo, ketchup.', price: 1250, category: 'Burgers', image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', is_available: true },
      { restaurant_id: restaurants[0]._id, name: 'Bacon King', description: 'Two 1/4 lb beef patties, 3 slices of bacon, American cheese.', price: 1550, category: 'Burgers', image_url: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500', is_available: true },
      { restaurant_id: restaurants[0]._id, name: 'Crispy Chicken Royale', description: 'Crispy white meat chicken, lettuce and mayo.', price: 950, category: 'Chicken', image_url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500', is_available: true },
      { restaurant_id: restaurants[0]._id, name: 'Large Onion Rings', description: 'Golden brown and crispy.', price: 450, category: 'Sides', image_url: 'https://images.unsplash.com/photo-1639129938911-b1a3067adb04?w=500', is_available: true },

      // Pizza Hut Items
      { restaurant_id: restaurants[1]._id, name: 'Pepperoni Lovers', description: 'Extra pepperoni and extra cheese.', price: 1850, category: 'Pizza', image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', is_available: true },
      { restaurant_id: restaurants[1]._id, name: 'Veggies Supreme', description: 'Mushrooms, green peppers, onions, and black olives.', price: 1650, category: 'Pizza', image_url: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500', is_available: true },
      { restaurant_id: restaurants[1]._id, name: 'Cheesy Garlic Bread', description: 'Toasted bread with garlic butter and melted cheese.', price: 550, category: 'Sides', image_url: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500', is_available: true },
      { restaurant_id: restaurants[1]._id, name: 'Choco Lava Cake', description: 'Warm chocolate cake with a molten heart.', price: 650, category: 'Dessert', image_url: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', is_available: true },

      // Sushi Zen Items
      { restaurant_id: restaurants[2]._id, name: 'Premium Salmon Nigiri', description: '6 pieces of fresh Atlantic salmon nigiri.', price: 2100, category: 'Sushi', image_url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500', is_available: true },
      { restaurant_id: restaurants[2]._id, name: 'California Roll', description: 'Crab, avocado, cucumber, and sesame seeds.', price: 1450, category: 'Rolls', image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500', is_available: true },
      { restaurant_id: restaurants[2]._id, name: 'Shrimp Tempura', description: 'Lightly battered and fried jumbo shrimp.', price: 1200, category: 'Appetizer', image_url: 'https://images.unsplash.com/photo-1599121231208-b73bc861184a?w=500', is_available: true },
      { restaurant_id: restaurants[2]._id, name: 'Miso Soup', description: 'Traditional Japanese soybean soup.', price: 350, category: 'Soup', image_url: 'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=500', is_available: true }
    ];

    await MenuItem.insertMany(menuItems);

    console.log('Database seeded successfully with 3 shops and unique menus!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedData();
