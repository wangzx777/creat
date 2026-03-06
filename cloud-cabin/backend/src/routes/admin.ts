import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { generateToken, authMiddleware } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { ApiResponse, JWTPayload } from '../types/index.js';

const router = Router();

// Admin credentials from environment
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD
  ? bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10)
  : bcrypt.hashSync('admin123', 10); // Default password for development

/**
 * @route POST /api/admin/login
 * @desc Admin login
 * @access Public
 */
router.post(
  '/login',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  asyncHandler(async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(errors.array()[0].msg, 400);
    }

    const { username, password } = req.body;

    // Check username
    if (username !== ADMIN_USERNAME) {
      throw new AppError('Invalid credentials', 401);
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
    if (!isValidPassword) {
      throw new AppError('Invalid credentials', 401);
    }

    // Generate JWT token
    const payload: Omit<JWTPayload, 'iat' | 'exp'> = {
      userId: 'admin',
      username: ADMIN_USERNAME,
    };

    const token = generateToken(payload);

    const response: ApiResponse<{ token: string; username: string }> = {
      success: true,
      data: {
        token,
        username: ADMIN_USERNAME,
      },
      message: 'Login successful',
    };

    res.json(response);
  })
);

/**
 * @route GET /api/admin/me
 * @desc Get current admin info
 * @access Private
 */
router.get(
  '/me',
  authMiddleware,
  asyncHandler(async (req, res) => {
    const user = req.user;

    if (!user) {
      throw new AppError('Unauthorized', 401);
    }

    const response: ApiResponse<{ userId: string; username: string }> = {
      success: true,
      data: {
        userId: user.userId,
        username: user.username,
      },
    };

    res.json(response);
  })
);

/**
 * @route POST /api/admin/logout
 * @desc Admin logout (client-side token removal)
 * @access Private
 */
router.post(
  '/logout',
  authMiddleware,
  asyncHandler(async (req, res) => {
    // Note: JWT tokens are stateless, so we can't really "logout" server-side
    // The client should remove the token from storage
    // For a more secure approach, consider using a token blacklist

    const response: ApiResponse<null> = {
      success: true,
      message: 'Logout successful',
    };

    res.json(response);
  })
);

/**
 * @route GET /api/admin/dashboard
 * @desc Get dashboard stats
 * @access Private
 */
router.get(
  '/dashboard',
  authMiddleware,
  asyncHandler(async (req, res) => {
    // TODO: Implement dashboard stats
    // - Total memories count
    // - Recent uploads
    // - Storage usage
    // - Mood history stats

    const response: ApiResponse<{
      memoriesCount: number;
      storageUsed: string;
      recentUploads: number;
    }> = {
      success: true,
      data: {
        memoriesCount: 0,
        storageUsed: '0 MB',
        recentUploads: 0,
      },
    };

    res.json(response);
  })
);

export default router;