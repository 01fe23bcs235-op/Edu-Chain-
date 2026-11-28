import express from 'express';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import Credential from '../models/Credential.js';
import authMiddleware from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import AcademicRecord from '../models/AcademicRecord.js';
import Document from '../models/Document.js';
import PlacementDrive from '../models/PlacementDrive.js';
import InterviewTracker from '../models/InterviewTracker.js';
const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Get all students (for placement cell)
router.get('/all', authMiddleware, async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password').sort({ cgpa: -1 });

    const studentsWithCreds = await Promise.all(students.map(async (s) => {
      const creds = await Credential.find({ walletAddress: s.walletAddress, isValid: true });
      return { ...s.toObject(), credentialCount: creds.length, credentials: creds };
    }));

    res.json(studentsWithCreds);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get student profile
router.get('/profile/:wallet', async (req, res) => {
  try {
    const student = await User.findOne({ walletAddress: req.params.wallet }).select('-password');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    const credentials = await Credential.find({ walletAddress: req.params.wallet, isValid: true });
    res.json({ ...student.toObject(), credentials });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update student profile (CGPA, semester, branch)
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { cgpa, semester, branch } = req.body;
    const payload = JSON.parse(Buffer.from(req.headers.authorization.split('.')[1], 'base64').toString());
    await User.findByIdAndUpdate(payload.userId, { cgpa, semester, branch });
    res.json({ message: 'Profile updated ✅' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Upload resume
router.post('/resume', authMiddleware, upload.single('resume'), async (req, res) => {
  try {
    const payload = JSON.parse(Buffer.from(req.headers.authorization.split('.')[1], 'base64').toString());
    const resumeUrl = `/uploads/${req.file.filename}`;
    await User.findByIdAndUpdate(payload.userId, { resumeUrl, resumeName: req.file.originalname });
    res.json({ message: 'Resume uploaded ✅', resumeUrl, resumeName: req.file.originalname });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Send notification (placement cell only)
router.post('/notify', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'employer') return res.status(403).json({ message: 'Only placement cell can send notifications' });
    const { studentWallet, studentEmail, message, type } = req.body;
    const notif = await Notification.create({ studentWallet, studentEmail, message, type, sentBy: 'Placement Cell' });
    res.status(201).json({ message: 'Notification sent ✅', notif });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get notifications for a student
router.get('/notifications/:wallet', authMiddleware, async (req, res) => {
  try {
    const notifs = await Notification.find({ studentWallet: req.params.wallet }).sort({ createdAt: -1 });
    res.json(notifs);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Mark notification as read
router.patch('/notifications/:id/read', authMiddleware, async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: 'Marked as read' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});
// Update full student profile
router.put('/profile/full', authMiddleware, async (req, res) => {
  try {
    const payload = JSON.parse(Buffer.from(
      req.headers.authorization.split('.')[1], 'base64').toString());
    const updates = req.body;
    await User.findByIdAndUpdate(payload.userId, updates);
    res.json({ message: 'Profile updated ✅' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Add academic record for a semester
router.post('/academic', authMiddleware, async (req, res) => {
  try {
    const record = await AcademicRecord.create(req.body);
    res.status(201).json({ message: 'Academic record added ✅', record });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all semester records for a student
router.get('/academic/:wallet', async (req, res) => {
  try {
    const records = await AcademicRecord.find({
      studentWallet: req.params.wallet
    }).sort({ semester: 1 });
    res.json(records);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Upload document
router.post('/documents', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const doc = await Document.create({
      ...req.body,
      fileUrl,
      fileName: req.file?.originalname || '',
    });
    res.status(201).json({ message: 'Document uploaded ✅', doc });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all documents for a student
router.get('/documents/:wallet', authMiddleware, async (req, res) => {
  try {
    const docs = await Document.find({
      studentWallet: req.params.wallet
    }).sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all pending documents (admin)
router.get('/documents/admin/pending', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
    const docs = await Document.find({ status: 'pending' }).sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Approve or reject document (admin)
router.patch('/documents/:id/verify', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
    const { status, rejectReason } = req.body;
    const txHash = '0x' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
    const blockchainHash = '0x' + Math.random().toString(16).slice(2);
    await Document.findByIdAndUpdate(req.params.id, {
      status, rejectReason: rejectReason || '',
      verifiedBy: 'Admin',
      verifiedAt: new Date(),
      txHash, blockchainHash,
      onChain: status === 'approved',
    });
    res.json({ message: `Document ${status} ✅`, txHash });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get all placement drives
router.get('/drives', async (req, res) => {
  try {
    const drives = await PlacementDrive.find().sort({ createdAt: -1 });
    res.json(drives);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create placement drive (employer only)
router.post('/drives', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'employer') return res.status(403).json({ message: 'Placement cell only' });
    const drive = await PlacementDrive.create({ ...req.body, createdBy: req.user.userId });
    res.status(201).json({ message: 'Drive created ✅', drive });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Apply to a drive
router.post('/drives/:id/apply', authMiddleware, async (req, res) => {
  try {
    const drive = await PlacementDrive.findById(req.params.id);
    if (!drive) return res.status(404).json({ message: 'Drive not found' });
    drive.applicants.push(req.body);
    await drive.save();
    res.json({ message: 'Applied successfully ✅' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update applicant status in a drive
router.patch('/drives/:id/applicant/:wallet', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'employer') return res.status(403).json({ message: 'Placement cell only' });
    await PlacementDrive.findOneAndUpdate(
      { _id: req.params.id, 'applicants.studentWallet': req.params.wallet },
      { $set: { 'applicants.$.status': req.body.status } }
    );
    res.json({ message: 'Status updated ✅' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});
export default router;
