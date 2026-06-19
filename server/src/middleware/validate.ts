import { Request, Response, NextFunction } from 'express';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateEnquiry(req: Request, res: Response, next: NextFunction) {
  const body = req.body ?? {};
  const name = cleanString(body.name);
  const email = cleanString(body.email).toLowerCase();
  const phone = cleanString(body.phone);
  const errors: string[] = [];

  if (!name) {
    errors.push('Name is required');
  }

  if (!email) {
    errors.push('Email is required');
  } else if (!emailRegex.test(email)) {
    errors.push('Invalid email format');
  }

  if (!phone) {
    errors.push('Phone number is required');
  } else if (phone.replace(/\D/g, '').length < 10) {
    errors.push('Phone number must contain at least 10 digits');
  }

  if (errors.length > 0) {
    res.status(400).json({ success: false, errors });
    return;
  }

  req.body = { name, email, phone };
  next();
}
