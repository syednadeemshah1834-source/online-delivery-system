import { Request, Response } from 'express';
import MenuItem from '../models/MenuItem';

export const getRestaurantMenu = async (req: Request, res: Response) => {
  try {
    const { restaurantId } = req.params;
    const menu = await MenuItem.find({ restaurant_id: restaurantId, is_available: true });
    res.json(menu);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const addMenuItem = async (req: any, res: Response) => {
  try {
    const { name, description, price, category, image_url } = req.body;
    const restaurant_id = req.user.restaurant_id;

    if (!restaurant_id) {
      return res.status(400).json({ error: 'User does not belong to a restaurant' });
    }

    const menuItem = new MenuItem({
      restaurant_id,
      name,
      description,
      price,
      category,
      image_url,
      is_available: true
    });

    await menuItem.save();
    res.status(201).json(menuItem);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMenuItem = async (req: any, res: Response) => {
  try {
    const menuItem = await MenuItem.findOneAndUpdate(
      { _id: req.params.itemId, restaurant_id: req.user.restaurant_id },
      req.body,
      { new: true }
    );

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found or unauthorized' });
    }

    res.json(menuItem);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
