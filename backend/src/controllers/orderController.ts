import { Response } from 'express';
import Order from '../models/Order';

export const createOrder = async (req: any, res: Response) => {
  try {
    const { restaurant_id, items, total_amount, delivery_address, payment_method } = req.body;
    const customer_id = req.user.id;

    if (req.user.role !== 'customer') {
      return res.status(403).json({ error: 'Only customers can place orders' });
    }

    const order = new Order({
      customer_id,
      restaurant_id,
      items,
      total_amount,
      delivery_address,
      payment_method,
      status: 'pending'
    });

    await order.save();
    res.status(201).json(order);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getOrders = async (req: any, res: Response) => {
  try {
    const { role, id, restaurant_id } = req.user;
    let orders;

    if (role === 'customer') {
      orders = await Order.find({ customer_id: id }).populate('restaurant_id', 'name');
    } else if (role === 'restaurant') {
      orders = await Order.find({ restaurant_id }).populate('customer_id', 'name');
    } else if (role === 'rider') {
      // Riders see pending and their accepted orders
      orders = await Order.find({
        $or: [{ status: 'ready' }, { rider_id: id }]
      }).populate('restaurant_id', 'name address');
    } else if (role === 'admin') {
      orders = await Order.find();
    }

    res.json(orders);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateOrderStatus = async (req: any, res: Response) => {
  try {
    const { status } = req.body;
    const orderId = req.params.id;

    // We can add logic to restrict which role can set which status,
    // e.g. restaurant can change to 'preparing', riders to 'picked'.
    // For simplicity, we just update it here.
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
