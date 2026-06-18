import { Request, Response, NextFunction } from 'express';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(req: Request, res: Response, next: NextFunction) {
  const { name, email, phone } = req.body;
  const errors: string[] = [];

  if (!name || !name.trim()) errors.push('Name is required');
  if (!email || !email.trim()) {
    errors.push('Email is required');
  } else if (!emailRegex.test(email)) {
    errors.push('Invalid email format');
  }
  if (!phone || !phone.trim()) {
    errors.push('Phone is required');
  } else if (phone.replace(/\D/g, '').length < 10) {
    errors.push('Phone must be at least 10 digits');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}
