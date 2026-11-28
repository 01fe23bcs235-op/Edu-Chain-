import mongoose from 'mongoose';

const roundSchema = new mongoose.Schema({
  roundName:  { type: String },
  roundType:  { type: String, enum: ['aptitude', 'coding', 'technical1', 'technical2', 'hr', 'gd', 'other'] },
  date:       { type: String },
  venue:      { type: String },
});

const applicantSchema = new mongoose.Schema({
  studentWallet:  { type: String },
  studentName:    { type: String },
  studentUsn:     { type: String },
  cgpa:           { type: Number },
  status: {
    type: String,
    enum: ['applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected', 'offer_accepted'],
    default: 'applied'
  },
  roundsCleared:  { type: [String], default: [] },
  offerLetter:    { type: String, default: '' },
  package:        { type: String, default: '' },
});

const placementDriveSchema = new mongoose.Schema({
  companyName:    { type: String, required: true },
  companyLogo:    { type: String, default: '' },
  roleOffered:    { type: String, required: true },
  ctc:            { type: String, default: '' },
  jobType:        { type: String, enum: ['full_time', 'intern', 'ppo'], default: 'full_time' },
  driveMode:      { type: String, enum: ['online', 'offline', 'hybrid'], default: 'offline' },
  driveDate:      { type: String },
  location:       { type: String, default: '' },
  description:    { type: String, default: '' },

  // Eligibility
  minCgpa:        { type: Number, default: 6.0 },
  allowedBranches:{ type: [String], default: ['CSE', 'ECE', 'ME', 'EEE'] },
  backlogAllowed: { type: Boolean, default: false },
  minAttendance:  { type: Number, default: 75 },

  rounds:         { type: [roundSchema], default: [] },
  applicants:     { type: [applicantSchema], default: [] },

  status:         { type: String, enum: ['upcoming', 'active', 'completed'], default: 'upcoming' },
  createdBy:      { type: String, default: '' },

}, { timestamps: true });

export default mongoose.model('PlacementDrive', placementDriveSchema);
