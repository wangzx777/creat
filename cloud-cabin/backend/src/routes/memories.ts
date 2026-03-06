import { Router } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { ApiResponse, Memory, CreateMemoryInput, MemoryFilter } from '../types/index.js';
import supabaseAdmin from '../config/supabase.js';

const router = Router();

/**
 * @route GET /api/memories
 * @desc Get all memories with pagination and filtering
 * @access Private
 */
router.get(
  '/',
  authMiddleware,
  asyncHandler(async (req, res) => {
    const {
      page = '1',
      limit = '20',
      orderBy = 'created_at',
      order = 'desc',
      tag,
      isFavorite,
      startDate,
      endDate,
    } = req.query as MemoryFilter;

    const pageNum = Math.max(1, parseInt(page as string, 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit as string, 10)));
    const offset = (pageNum - 1) * limitNum;

    // Build query
    let query = supabaseAdmin
      .from('memories')
      .select('*', { count: 'exact' });

    // Apply filters
    if (tag) {
      query = query.contains('tags', [tag]);
    }

    if (isFavorite !== undefined) {
      query = query.eq('is_favorite', isFavorite === 'true');
    }

    if (startDate) {
      query = query.gte('happened_at', startDate);
    }

    if (endDate) {
      query = query.lte('happened_at', endDate);
    }

    // Apply ordering and pagination
    query = query
      .order(orderBy as string, { ascending: order === 'asc' })
      .range(offset, offset + limitNum - 1);

    const { data, error, count } = await query;

    if (error) {
      console.error('Error fetching memories:', error);
      throw new AppError('Failed to fetch memories', 500);
    }

    const totalPages = Math.ceil((count || 0) / limitNum);

    const response: ApiResponse<{
      memories: Memory[];
      pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
      };
    }> = {
      success: true,
      data: {
        memories: data || [],
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: count || 0,
          totalPages,
        },
      },
    };

    res.json(response);
  })
);

/**
 * @route GET /api/memories/:id
 * @desc Get a single memory by ID
 * @access Private
 */
router.get(
  '/:id',
  authMiddleware,
  [param('id').isInt({ min: 1 }).withMessage('Invalid memory ID')],
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    const { data, error } = await supabaseAdmin
      .from('memories')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Memory not found', 404);
      }
      console.error('Error fetching memory:', error);
      throw new AppError('Failed to fetch memory', 500);
    }

    const response: ApiResponse<Memory> = {
      success: true,
      data,
    };

    res.json(response);
  })
);

/**
 * @route POST /api/memories
 * @desc Create a new memory
 * @access Private
 */
router.post(
  '/',
  authMiddleware,
  [
    body('image_url').isURL().withMessage('Valid image URL is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('tags').isArray().optional(),
    body('media_type').isIn(['image', 'gif', 'video']).withMessage('Invalid media type'),
    body('happened_at').isISO8601().withMessage('Valid date is required'),
  ],
  asyncHandler(async (req, res) => {
    const {
      image_url,
      description,
      tags = [],
      media_type,
      is_favorite = false,
      happened_at,
    } = req.body;

    // Create memory object
    const newMemory: Partial<Memory> = {
      image_url,
      description,
      tags,
      media_type,
      is_favorite,
      happened_at,
      x: 0, // Will be set by frontend
      y: 0,
      width: 0,
      height: 0,
    };

    const { data, error } = await supabaseAdmin
      .from('memories')
      .insert(newMemory)
      .select()
      .single();

    if (error) {
      console.error('Error creating memory:', error);
      throw new AppError('Failed to create memory', 500);
    }

    const response: ApiResponse<Memory> = {
      success: true,
      data,
      message: 'Memory created successfully',
    };

    res.status(201).json(response);
  })
);

/**
 * @route PUT /api/memories/:id
 * @desc Update a memory
 * @access Private
 */
router.put(
  '/:id',
  authMiddleware,
  [
    param('id').isInt({ min: 1 }).withMessage('Invalid memory ID'),
    body('description').optional().trim().notEmpty(),
    body('tags').optional().isArray(),
    body('is_favorite').optional().isBoolean(),
  ],
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const {
      image_url,
      description,
      tags,
      is_favorite,
      x,
      y,
      width,
      height,
    } = req.body;

    // Build update object
    const updates: Partial<Memory> = {};

    if (image_url !== undefined) updates.image_url = image_url;
    if (description !== undefined) updates.description = description;
    if (tags !== undefined) updates.tags = tags;
    if (is_favorite !== undefined) updates.is_favorite = is_favorite;
    if (x !== undefined) updates.x = x;
    if (y !== undefined) updates.y = y;
    if (width !== undefined) updates.width = width;
    if (height !== undefined) updates.height = height;

    if (Object.keys(updates).length === 0) {
      throw new AppError('No fields to update', 400);
    }

    const { data, error } = await supabaseAdmin
      .from('memories')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Memory not found', 404);
      }
      console.error('Error updating memory:', error);
      throw new AppError('Failed to update memory', 500);
    }

    const response: ApiResponse<Memory> = {
      success: true,
      data,
      message: 'Memory updated successfully',
    };

    res.json(response);
  })
);

/**
 * @route DELETE /api/memories/:id
 * @desc Delete a memory
 * @access Private
 */
router.delete(
  '/:id',
  authMiddleware,
  [param('id').isInt({ min: 1 }).withMessage('Invalid memory ID')],
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Get memory to find image URL
    const { data: memory, error: fetchError } = await supabaseAdmin
      .from('memories')
      .select('image_url')
      .eq('id', id)
      .single();

    if (fetchError) {
      if (fetchError.code === 'PGRST116') {
        throw new AppError('Memory not found', 404);
      }
      console.error('Error fetching memory:', fetchError);
      throw new AppError('Failed to fetch memory', 500);
    }

    // Delete the file from R2 (optional, but recommended)
    try {
      const { deleteFile } = await import('../utils/upload.js');
      // Extract key from URL
      const url = new URL(memory.image_url);
      const key = url.pathname.substring(1); // Remove leading slash
      await deleteFile(key);
    } catch (deleteError) {
      // Log but don't fail if file deletion fails
      console.warn('Failed to delete file from R2:', deleteError);
    }

    // Delete from database
    const { error: deleteError } = await supabaseAdmin
      .from('memories')
      .delete()
      .eq('id', id);

    if (deleteError) {
      console.error('Error deleting memory:', deleteError);
      throw new AppError('Failed to delete memory', 500);
    }

    const response: ApiResponse<null> = {
      success: true,
      message: 'Memory deleted successfully',
    };

    res.json(response);
  })
);

export default router;