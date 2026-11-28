import mongoose from 'mongoose';

const credentialSchema = new mongoose.Schema({
  // Common fields
  recordType: { 
    type: String, 
    enum: ['academic', 'health', 'identity', 'employment', 'license'],
    required: true 
  },
  holderName:    { type: String, required: true },
  walletAddress: { type: String, required: true },
  issuedBy:      { type: String, required: true },
  ipfsHash:      { type: String, default: '' },
  txHash:        { type: String, default: '' },
  isValid:       { type: Boolean, default: true },

  // Academic
  degree:      { type: String },
  institution: { type: String },
  graduationYear: { type: Number },
  grade:       { type: String },

  // Health
  recordTitle:   { type: String },
  diagnosis:     { type: String },
  treatment:     { type: String },
  hospital:      { type: String },
  doctorName:    { type: String },
  dateOfRecord:  { type: Date },

  // Identity
  documentType:   { type: String },
  documentNumber: { type: String },
  dateOfBirth:    { type: Date },
  nationality:    { type: String },
  expiryDate:     { type: Date },

  // Employment
  jobTitle:     { type: String },
  company:      { type: String },
  startDate:    { type: Date },
  endDate:      { type: Date },
  employmentType: { type: String },

  // License
  licenseType:   { type: String },
  licenseNumber: { type: String },
  issuingBody:   { type: String },
  validUntil:    { type: Date },

}, { timestamps: true });

export default mongoose.model('Credential', credentialSchema);
