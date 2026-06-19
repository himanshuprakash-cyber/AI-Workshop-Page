import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { validateEnquiry } from '../middleware/validate';

interface EnquiryDocument {
  name: string;
  email: string;
  phone: string;
  submittedAt: Date;
}

const router = Router();

const enquirySchema = new mongoose.Schema<EnquiryDocument>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
});

let EnquiryModel: mongoose.Model<EnquiryDocument> | null = null;

function getEnquiryModel() {
  if (!EnquiryModel) {
    const existingModel = mongoose.models.Enquiry as mongoose.Model<EnquiryDocument> | undefined;
    EnquiryModel = existingModel ?? mongoose.model<EnquiryDocument>('Enquiry', enquirySchema);
  }

  return EnquiryModel;
}

export function initEnquiryModel() {
  getEnquiryModel();
}

router.post('/', validateEnquiry, async (req: Request, res: Response) => {
  const { name, email, phone } = req.body as Pick<EnquiryDocument, 'name' | 'email' | 'phone'>;
  const submittedAt = new Date();

  try {
    if (mongoose.connection.readyState === 1) {
      await getEnquiryModel().create({ name, email, phone, submittedAt });
    }

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: {
        name,
        email,
        phone,
        submittedAt: submittedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error('Failed to save enquiry:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

export default router;
