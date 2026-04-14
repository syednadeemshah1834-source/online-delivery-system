import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password_hash: string;
  phone: string;
  role: 'customer' | 'restaurant' | 'rider' | 'admin';
  restaurant_id?: mongoose.Types.ObjectId;
  status: 'active' | 'inactive';
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  phone: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['customer', 'restaurant', 'rider', 'admin'],
    default: 'customer'
  },
  restaurant_id: { type: Schema.Types.ObjectId, ref: 'Restaurant', default: null },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);
