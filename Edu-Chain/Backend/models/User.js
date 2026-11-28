import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  // Basic auth
  name:          { type: String, required: true },
  email:         { type: String, required: true, unique: true },
  password:      { type: String, required: true },
  role:          { type: String, enum: ['admin', 'student', 'employer'], default: 'student' },
  walletAddress: { type: String, default: '' },

  // Student identity
  usn:           { type: String, default: '' },
  phone:         { type: String, default: '' },
  dob:           { type: String, default: '' },
  gender:        { type: String, default: '' },
  section:       { type: String, default: '' },
  admissionYear: { type: Number, default: 0 },
  category:      { type: String, default: '' },
  bloodGroup:    { type: String, default: '' },
  aadhaar:       { type: String, default: '' },
  address:       { type: String, default: '' },
  parentName:    { type: String, default: '' },
  parentPhone:   { type: String, default: '' },

  // Academic profile
  branch:        { type: String, default: '' },
  semester:      { type: Number, default: 1 },
  cgpa:          { type: Number, default: 0 },
  github:        { type: String, default: '' },
  linkedin:      { type: String, default: '' },
  skills:        { type: [String], default: [] },

  // Pre-university
  tenth_school:   { type: String, default: '' },
  tenth_board:    { type: String, default: '' },
  tenth_year:     { type: Number, default: 0 },
  tenth_percent:  { type: Number, default: 0 },
  tenth_regNo:    { type: String, default: '' },

  puc_college:    { type: String, default: '' },
  puc_board:      { type: String, default: '' },
  puc_percent:    { type: Number, default: 0 },
  puc_pcm:        { type: Number, default: 0 },
  puc_year:       { type: Number, default: 0 },
  puc_regNo:      { type: String, default: '' },

  cet_rank:       { type: Number, default: 0 },
  cet_score:      { type: Number, default: 0 },
  cet_appNo:      { type: String, default: '' },
  cet_year:       { type: Number, default: 0 },
  cet_type:       { type: String, default: 'KCET' },

  // Resume
  resumeUrl:      { type: String, default: '' },
  resumeName:     { type: String, default: '' },

  // Placement
  placementStatus: { type: String, enum: ['eligible', 'ineligible', 'placed', 'not_applicable'], default: 'eligible' },
  placedCompany:   { type: String, default: '' },
  placedPackage:   { type: String, default: '' },

}, { timestamps: true });

export default mongoose.model('User', userSchema);
