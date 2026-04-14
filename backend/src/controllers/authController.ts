import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Restaurant from '../models/Restaurant';

const generateToken = (user: any) => {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email, restaurant_id: user.restaurant_id },
    process.env.JWT_SECRET as string,
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password, role } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      // Universal Access: Update role to match what the user selected
      user.role = role || user.role;
      await user.save();
      
      const token = generateToken(user);
      return res.status(200).json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email, restaurant_id: user.restaurant_id } });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email,
      phone,
      password_hash,
      role: role || 'customer',
      status: 'active'
    });

    await user.save();

    const token = generateToken(user);

    res.status(201).json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, role, restaurant_id } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      // Auto-register dynamically with any credentials
      const salt = await bcrypt.genSalt(10);
      const password_hash = await bcrypt.hash(password || 'default', salt);
      user = new User({
        name: email.split('@')[0],
        email,
        phone: '0000000000',
        password_hash,
        role: role || 'customer',
        status: 'active'
      });
      await user.save();
    } else {
      // Universal Access: Update role to match what the user selected in this session
      // This allows testing different dashboards with the same email
      user.role = role || user.role;
      await user.save();
    }

    // Dynamic Shop Assignment for Restaurant Admins
    if (user.role === 'restaurant') {
       if (restaurant_id) {
         // Support both mock IDs (res-1) and real ObjectIds
         let targetId = restaurant_id;
         if (restaurant_id.startsWith('res-')) {
            const found = await Restaurant.findOne({ name: new RegExp(restaurant_id === 'res-1' ? 'Burger King' : restaurant_id === 'res-2' ? 'Pizza Hut' : 'Sushi Zen', 'i') });
            if (found) targetId = found._id;
         }
         user.restaurant_id = targetId;
         await user.save();
       } else if (!user.restaurant_id) {
         // Fallback to Burger King if no choice was made
         const defaultRes = await Restaurant.findOne({ name: 'Burger King' });
         if (defaultRes) {
           user.restaurant_id = defaultRes._id as any;
           await user.save();
         }
       }
    }

    // SECURE BYPASS: Generate valid token for ANY user found or created above
    const token = generateToken(user);

    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        role: user.role, 
        email: user.email, 
        restaurant_id: user.restaurant_id 
      } 
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select('-password_hash');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // If role is restaurant, also send restaurant info
    let restaurant = null;
    if (user.restaurant_id) {
      restaurant = await Restaurant.findById(user.restaurant_id);
    }
    
    res.json({ user, restaurant });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
