import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  studentWallet: { type: String, required: true },
  studentEmail:  { type: String },
  message:       { type: String, required: true },
  sentBy:        { type: String, default: 'Placement Cell' },
  isRead:        { type: Boolean, default: false },
  type:          { type: String, enum: ['shortlist', 'interview', 'offer', 'general'], default: 'general' },
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
