import mongoose, { Schema, Document } from 'mongoose';

export interface IRestaurant extends Document {
  name: string;
  owner_email: string;
  phone: string;
  address: string;
  cuisine_type: string;
  logo_url?: string;
  operating_hours: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  created_at: Date;
  approved_by?: mongoose.Types.ObjectId;
  approved_at?: Date;
}

const RestaurantSchema: Schema = new Schema({
  name: { type: String, required: true },
  owner_email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  cuisine_type: { type: String, required: true },
  logo_url: { type: String, default: 'https://via.placeholder.com/150' },
  operating_hours: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending'
  },
  created_at: { type: Date, default: Date.now },
  approved_by: { type: Schema.Types.ObjectId, ref: 'User' },
  approved_at: { type: Date }
});

export default mongoose.model<IRestaurant>('Restaurant', RestaurantSchema);
