import { body } from 'express-validator';

export const registerValidator = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('email').trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional({ checkFalsy: true }).trim()
    .matches(/^[0-9+\-\s()]{7,20}$/).withMessage('Must be a valid phone number'),
  body('address').optional({ checkFalsy: true }).trim()
    .isLength({ max: 300 }).withMessage('Address cannot exceed 300 characters'),
  body('role').optional().isIn(['Admin', 'Customer']).withMessage('Role must be Admin or Customer'),
];

export const loginValidator = [
  body('email').trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];
