import { Router } from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { ApiResponse, UploadResult } from '../types/index.js';
import {
  uploadFile,
  getPresignedUploadUrl,
  generateKey,
  validateFileType,
  validateFileSize,
  getContentType,
} from '../utils/upload.js';

const router = Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
  },
  fileFilter: (req, file, cb) => {
    // Accept images and audio files
    const allowedTypes = [
      ...process.env.ALLOWED_IMAGE_TYPES?.split(',') || [],
      ...process.env.ALLOWED_AUDIO_TYPES?.split(',') || [],
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type: ${file.mimetype}`));
    }
  },
});

/**
 * @route POST /api/upload/image
 * @desc Upload an image file directly
 * @access Private
 */
router.post(
  '/image',
  authMiddleware,
  upload.single('image'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new AppError('No image file provided', 400);
    }

    const { buffer, originalname, mimetype } = req.file;

    // Validate file type
    if (!validateFileType(mimetype, 'image')) {
      throw new AppError('Invalid image file type', 400);
    }

    // Validate file size
    if (!validateFileSize(buffer.length)) {
      throw new AppError('File size exceeds limit', 400);
    }

    // Generate key and upload
    const key = generateKey(originalname, 'images');
    const result = await uploadFile(buffer, key, mimetype);

    const response: ApiResponse<UploadResult> = {
      success: true,
      data: result,
      message: 'Image uploaded successfully',
    };

    res.json(response);
  })
);

/**
 * @route POST /api/upload/audio
 * @desc Upload an audio file directly
 * @access Private
 */
router.post(
  '/audio',
  authMiddleware,
  upload.single('audio'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new AppError('No audio file provided', 400);
    }

    const { buffer, originalname, mimetype } = req.file;

    // Validate file type
    if (!validateFileType(mimetype, 'audio')) {
      throw new AppError('Invalid audio file type', 400);
    }

    // Validate file size
    if (!validateFileSize(buffer.length)) {
      throw new AppError('File size exceeds limit', 400);
    }

    // Generate key and upload
    const key = generateKey(originalname, 'audio');
    const result = await uploadFile(buffer, key, mimetype);

    const response: ApiResponse<UploadResult> = {
      success: true,
      data: result,
      message: 'Audio uploaded successfully',
    };

    res.json(response);
  })
);

/**
 * @route POST /api/upload/presigned
 * @desc Get a presigned URL for direct upload to R2
 * @access Private
 */
router.post(
  '/presigned',
  authMiddleware,
  asyncHandler(async (req, res) => {
    const { filename, contentType, folder = 'images' } = req.body;

    if (!filename || !contentType) {
      throw new AppError('Filename and contentType are required', 400);
    }

    // Validate folder
    const allowedFolders = ['images', 'audio', 'memories'];
    if (!allowedFolders.includes(folder)) {
      throw new AppError('Invalid folder', 400);
    }

    // Generate key
    const key = generateKey(filename, folder as 'images' | 'audio' | 'memories');

    // Generate presigned URL
    const result = await getPresignedUploadUrl(key, contentType, 300);

    const response: ApiResponse<typeof result> = {
      success: true,
      data: result,
      message: 'Presigned URL generated successfully',
    };

    res.json(response);
  })
);

/**
 * @route DELETE /api/upload/:key
 * @desc Delete a file from R2
 * @access Private
 */
router.delete(
  '/:key(*)', // (*) allows slashes in the key parameter
  authMiddleware,
  asyncHandler(async (req, res) => {
    const { key } = req.params;

    if (!key) {
      throw new AppError('File key is required', 400);
    }

    // Delete from R2
    const { deleteFile } = await import('../utils/upload.js');
    await deleteFile(key);

    const response: ApiResponse<null> = {
      success: true,
      message: 'File deleted successfully',
    };

    res.json(response);
  })
);

export default router;