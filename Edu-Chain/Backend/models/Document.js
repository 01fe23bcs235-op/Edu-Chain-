import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  studentWallet:  { type: String, required: true },
  studentUsn:     { type: String, default: '' },
  studentName:    { type: String, default: '' },

  docType: {
    type: String,
    enum: [
      'tenth_marks', 'puc_marks', 'cet_scorecard',
      'semester_marks', 'degree_certificate',
      'provisional_certificate', 'transfer_certificate',
      'bonafide', 'internship_offer', 'internship_completion',
      'placement_offer', 'aws_cert', 'nptel_cert',
      'coursera_cert', 'cisco_cert', 'google_cert',
      'microsoft_cert', 'hackathon', 'research_paper',
      'sports_cert', 'nss_ncc', 'other'
    ],
    required: true
  },

  docTitle:       { type: String, required: true },
  issuer:         { type: String, default: '' },
  issueDate:      { type: String, default: '' },
  fileUrl:        { type: String, default: '' },
  fileName:       { type: String, default: '' },
  ipfsHash:       { type: String, default: '' },

  // Verification
  status:         { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  verifiedBy:     { type: String, default: '' },
  verifiedAt:     { type: Date },
  rejectReason:   { type: String, default: '' },

  // Blockchain
  blockchainHash: { type: String, default: '' },
  txHash:         { type: String, default: '' },
  onChain:        { type: Boolean, default: false },

}, { timestamps: true });

export default mongoose.model('Document', documentSchema);
