import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  code:      { type: String },
  name:      { type: String },
  internal:  { type: Number },
  external:  { type: Number },
  grade:     { type: String },
  credits:   { type: Number },
});

const academicRecordSchema = new mongoose.Schema({
  studentWallet: { type: String, required: true },
  studentUsn:    { type: String, required: true },
  semester:      { type: Number, required: true },
  sgpa:          { type: Number, default: 0 },
  cgpa:          { type: Number, default: 0 },
  creditsEarned: { type: Number, default: 0 },
  backlogs:      { type: Number, default: 0 },
  attendance:    { type: Number, default: 0 },
  resultStatus:  { type: String, enum: ['pass', 'fail', 'pending'], default: 'pending' },
  subjects:      { type: [subjectSchema], default: [] },
  marksCardUrl:  { type: String, default: '' },
  resultPdfUrl:  { type: String, default: '' },
  blockchainHash:    { type: String, default: '' },
  txHash:            { type: String, default: '' },
  verifiedByAdmin:   { type: Boolean, default: false },
  verifiedAt:        { type: Date },
}, { timestamps: true });

export default mongoose.model('AcademicRecord', academicRecordSchema);
