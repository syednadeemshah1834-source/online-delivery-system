import { Request, Response } from 'express';
import Restaurant from '../models/Restaurant';
import User from '../models/User';
import bcrypt from 'bcryptjs';

export const registerRestaurant = async (req: Request, res: Response) => {
  try {
    const { name, owner_email, phone, address, cuisine_type, operating_hours, owner_name, password } = req.body;

    const existingUser = await User.findOne({ email: owner_email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const restaurant = new Restaurant({
      name,
      owner_email,
      phone,
      address,
      cuisine_type,
      operating_hours,
      status: 'pending'
    });

    await restaurant.save();

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const user = new User({
      name: owner_name,
      email: owner_email,
      phone,
      password_hash,
      role: 'restaurant',
      restaurant_id: restaurant._id,
      status: 'active'
    });

    await user.save();

    res.status(201).json({ message: 'Restaurant registration submitted, pending approval.', restaurant });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getApprovedRestaurants = async (req: Request, res: Response) => {
  try {
    const restaurants = await Restaurant.find({ status: 'approved' });
    res.json(restaurants);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getPendingRestaurants = async (req: Request, res: Response) => {
  try {
    const restaurants = await Restaurant.find({ status: 'pending' });
    res.json(restaurants);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const approveRestaurant = async (req: any, res: Response) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'approved', 
        approved_by: req.user.id,
        approved_at: new Date()
      },
      { new: true }
    );

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getRiders = async (req: Request, res: Response) => {
  try {
    const riders = await User.find({ role: 'rider' }).select('name email phone');
    res.json(riders);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
