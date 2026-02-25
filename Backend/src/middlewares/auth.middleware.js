import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

export const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    // 1. Extract token from multiple possible sources
    const token =
      req.cookies?.accessToken ||
      req.header('Authorization')?.replace('Bearer ', '') ||
      req.headers?.authorization?.replace('Bearer ', '');

    // 2. Debugging logs (remove in production if needed)
    // console.log('[AUTH] Incoming request:', {
    //   cookies: req.cookies,
    //   headers: req.headers,
    //   extractedToken: token ? '***REDACTED***' : null,
    // });

    // 3. Validate token existence
    if (!token) {
      throw new ApiError(401, 'Unauthorized: No token provided');
    }

    // 4. Verify token
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    if (!decodedToken?._id) {
      throw new ApiError(401, 'Invalid token: Missing user ID');
    }

    // 5. Fetch user (exclude sensitive fields)
    const user = await User.findById(decodedToken._id).select(
      '-password -refreshToken'
    );
    if (!user) {
      throw new ApiError(401, 'User not found for this token');
    }

    // 6. Attach user to request
    req.user = user;
    next();
  } catch (error) {
    console.error('[AUTH ERROR]', error.message);
    throw new ApiError(401, error.message || 'Authentication failed');
  }
});