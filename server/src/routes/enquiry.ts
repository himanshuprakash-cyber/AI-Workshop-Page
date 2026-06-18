import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { validateEnquiry } from '../middleware/validate';

const router = Router();

// only define schema if mongo is available
let EnquiryModel: mongoose.Model<any> | null = null;

if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
  const enquirySchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    submittedAt: { type: Date, default: Date.now },
  });
  EnquiryModel = mongoose.model('Enquiry', enquirySchema);
}

export function initEnquiryModel() {
  if (!EnquiryModel) {
    const enquirySchema = new mongoose.Schema({
      name: String,
      email: String,
      phone: String,
      submittedAt: { type: Date, default: Date.now },
    });
    EnquiryModel = mongoose.model('Enquiry', enquirySchema);
  }
}

router.post('/', validateEnquiry, async (req: Request, res: Response) => {
  const { name, email, phone } = req.body;
  const submittedAt = new Date().toISOString();

  try {
    if (EnquiryModel && mongoose.connection.readyState === 1) {
      await EnquiryModel.create({ name, email, phone, submittedAt });
    }

    res.json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: { name, email, phone, submittedAt },
    });
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
