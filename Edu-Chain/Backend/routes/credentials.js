import express from 'express';
import Credential from '../models/Credential.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Issue any type of credential (admin only)
router.post('/issue', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can issue records' });
    }
    const credential = await Credential.create({
      ...req.body,
      walletAddress: req.body.walletAddress.toLowerCase()
    });
    res.status(201).json({ message: 'Record issued successfully ✅', credential });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all records for a wallet
router.get('/student/:wallet', async (req, res) => {
  try {
    const credentials = await Credential.find({
      walletAddress: req.params.wallet.toLowerCase()
    }).sort({ createdAt: -1 });
    res.json(credentials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get records by type for a wallet
router.get('/student/:wallet/:type', async (req, res) => {
  try {
    const credentials = await Credential.find({
      walletAddress: req.params.wallet.toLowerCase(),
      recordType: req.params.type
    }).sort({ createdAt: -1 });
    res.json(credentials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Verify records by wallet
router.get('/verify/:wallet', async (req, res) => {
  try {
    const credentials = await Credential.find({
      walletAddress: req.params.wallet.toLowerCase(),
      isValid: true
    }).sort({ createdAt: -1 });

    const summary = {
      academic: credentials.filter(c => c.recordType === 'academic').length,
      health: credentials.filter(c => c.recordType === 'health').length,
      identity: credentials.filter(c => c.recordType === 'identity').length,
      employment: credentials.filter(c => c.recordType === 'employment').length,
      license: credentials.filter(c => c.recordType === 'license').length,
    };

    res.json({ verified: credentials.length > 0, total: credentials.length, summary, credentials });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get platform stats
router.get('/stats/platform', async (req, res) => {
  try {
    const total = await Credential.countDocuments();
    const academic = await Credential.countDocuments({ recordType: 'academic' });
    const health = await Credential.countDocuments({ recordType: 'health' });
    const identity = await Credential.countDocuments({ recordType: 'identity' });
    const employment = await Credential.countDocuments({ recordType: 'employment' });
    const license = await Credential.countDocuments({ recordType: 'license' });
    res.json({ total, academic, health, identity, employment, license });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Revoke a credential
router.patch('/revoke/:id', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can revoke records' });
    }
    await Credential.findByIdAndUpdate(req.params.id, { isValid: false });
    res.json({ message: 'Record revoked successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
