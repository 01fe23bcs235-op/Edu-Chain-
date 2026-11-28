import mongoose from 'mongoose';

const interviewTrackerSchema = new mongoose.Schema({
  studentWallet:  { type: String, required: true },
  studentUsn:     { type: String, default: '' },
  driveId:        { type: mongoose.Schema.Types.ObjectId, ref: 'PlacementDrive' },
  companyName:    { type: String, required: true },
  roleApplied:    { type: String },

  rounds: [{
    roundName:   { type: String },
    roundType:   { type: String },
    date:        { type: String },
    status:      { type: String, enum: ['pending', 'pass', 'fail'], default: 'pending' },
    remarks:     { type: String, default: '' },
  }],

  overallStatus: {
    type: String,
    enum: ['applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected', 'offer_accepted'],
    default: 'applied'
  },

  offerPackage:   { type: String, default: '' },
  offerDate:      { type: String, default: '' },
  offerLetterUrl: { type: String, default: '' },

}, { timestamps: true });

export default mongoose.model('InterviewTracker', interviewTrackerSchema);
