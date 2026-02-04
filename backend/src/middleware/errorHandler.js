import { errorResponse } from '../utils/response.js';

export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return errorResponse(res, 400, 'Validation failed', errors);
  }
  
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return errorResponse(res, 409, `${field} already exists`);
  }
  
  if (err.name === 'CastError') {
    return errorResponse(res, 400, 'Invalid ID format');
  }
  
  return errorResponse(res, err.statusCode || 500, err.message || 'Internal server error');
};

export const notFound = (req, res) => {
  errorResponse(res, 404, 'Route not found');
};
