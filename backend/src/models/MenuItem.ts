import mongoose, { Schema, Document } from 'mongoose';

export interface IMenuItem extends Document {
  restaurant_id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_available: boolean;
  created_at: Date;
}

const MenuItemSchema: Schema = new Schema({
  restaurant_id: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image_url: { type: String, default: 'https://via.placeholder.com/150' },
  is_available: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);
