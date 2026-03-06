import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import mime from 'mime-types';
import { UploadResult, PresignedUrlResponse } from '../types/index.js';
import {
  r2Client,
  bucketName,
  getPublicUrl,
  generateUploadUrl,
  generateDownloadUrl,
  deleteObject,
} from '../config/r2.js';

// Allowed file types
const ALLOWED_IMAGE_TYPES = process.env.ALLOWED_IMAGE_TYPES?.split(',') || [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

const ALLOWED_AUDIO_TYPES = process.env.ALLOWED_AUDIO_TYPES?.split(',') || [
  'audio/mpeg',
  'audio/wav',
  'audio/ogg',
  'audio/mp3',
];

const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE || '10485760', 10); // 10MB

/**
 * Generate a unique key for R2 storage
 */
export function generateKey(
  originalName: string,
  folder: 'images' | 'audio' | 'memories' = 'images'
): string {
  const ext = path.extname(originalName) || '.bin';
  const uuid = uuidv4();
  return `${folder}/${uuid}${ext}`;
}

/**
 * Validate file type
 */
export function validateFileType(
  mimetype: string,
  type: 'image' | 'audio'
): boolean {
  if (type === 'image') {
    return ALLOWED_IMAGE_TYPES.includes(mimetype);
  }
  if (type === 'audio') {
    return ALLOWED_AUDIO_TYPES.includes(mimetype);
  }
  return false;
}

/**
 * Validate file size
 */
export function validateFileSize(size: number): boolean {
  return size <= MAX_FILE_SIZE;
}

/**
 * Get content type from file path
 */
export function getContentType(filePath: string): string {
  return mime.lookup(filePath) || 'application/octet-stream';
}

/**
 * Upload a file to R2
 */
export async function uploadFile(
  buffer: Buffer,
  key: string,
  contentType: string
): Promise<UploadResult> {
  const uploadUrl = await generateUploadUrl(key, contentType, 300);

  // Upload the file using the presigned URL
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    body: buffer,
    headers: {
      'Content-Type': contentType,
    },
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return {
    url: getPublicUrl(key),
    key,
    contentType,
    size: buffer.length,
  };
}

/**
 * Generate presigned upload URL
 */
export async function getPresignedUploadUrl(
  key: string,
  contentType: string,
  expiresIn: number = 300
): Promise<PresignedUrlResponse> {
  const uploadUrl = await generateUploadUrl(key, contentType, expiresIn);

  return {
    uploadUrl,
    accessUrl: getPublicUrl(key),
    key,
  };
}

/**
 * Generate presigned download URL
 */
export async function getPresignedDownloadUrl(
  key: string,
  expiresIn: number = 300
): Promise<string> {
  return await generateDownloadUrl(key, expiresIn);
}

/**
 * Delete a file from R2
 */
export async function deleteFile(key: string): Promise<void> {
  await deleteObject(key);
}

export default {
  generateKey,
  validateFileType,
  validateFileSize,
  getContentType,
  uploadFile,
  getPresignedUploadUrl,
  getPresignedDownloadUrl,
  deleteFile,
};