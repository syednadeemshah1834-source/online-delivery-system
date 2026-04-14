import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  customer_id: mongoose.Types.ObjectId;
  restaurant_id: mongoose.Types.ObjectId;
  rider_id?: mongoose.Types.ObjectId;
  items: any[];
  total_amount: number;
  payment_method: 'cod' | 'online';
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked' | 'delivered' | 'cancelled';
  delivery_address: string;
  created_at: Date;
}

const OrderSchema: Schema = new Schema({
  customer_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  restaurant_id: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  rider_id: { type: Schema.Types.ObjectId, ref: 'User' },
  items: { type: [Schema.Types.Mixed], required: true },
  total_amount: { type: Number, required: true },
  payment_method: { type: String, enum: ['cod', 'online'], required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'picked', 'delivered', 'cancelled'],
    default: 'pending'
  },
  delivery_address: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model<IOrder>('Order', OrderSchema);
