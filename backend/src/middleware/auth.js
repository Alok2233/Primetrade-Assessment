import { verifyToken } from '../utils/jwt.js';
import { errorResponse } from '../utils/response.js';
import User from '../models/User.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 401, 'Authentication required');
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return errorResponse(res, 401, 'Authentication token missing');
    }
    
    const decoded = verifyToken(token);
    
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return errorResponse(res, 401, 'User not found');
    }
    
    req.user = {
      id: user._id.toString(),
      email: user.email,
      name: user.name
    };
    
    next();
  } catch (error) {
    if (error.message === 'Invalid token' || error.name === 'JsonWebTokenError') {
      return errorResponse(res, 401, 'Invalid authentication token');
    }
    if (error.name === 'TokenExpiredError') {
      return errorResponse(res, 401, 'Authentication token expired');
    }
    return errorResponse(res, 500, 'Authentication failed');
  }
};
