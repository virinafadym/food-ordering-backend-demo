import { param } from 'express-validator';
import mongoose from 'mongoose';

// Reusable ObjectId param validator, e.g. objectIdParam('id')
export const objectIdParam = (name = 'id') =>
  param(name).custom((value) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new Error(`${name} must be a valid MongoDB ObjectId`);
    }
    return true;
  });
