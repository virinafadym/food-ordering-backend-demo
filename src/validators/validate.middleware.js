import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

// Runs after an express-validator chain; if any rule failed, it throws a
// consistent 400 ApiError with all validation messages attached.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const details = errors.array().map((e) => ({ field: e.path, message: e.msg }));
    return next(new ApiError(400, 'Validation failed', details));
  }
  next();
};

export default validate;
