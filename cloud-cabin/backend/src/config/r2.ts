import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const r2Endpoint = process.env.R2_ENDPOINT;
const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID;
const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const r2BucketName = process.env.R2_BUCKET_NAME || 'cloud-cabin';
const r2PublicUrl = process.env.R2_PUBLIC_URL;

if (!r2Endpoint || !r2AccessKeyId || !r2SecretAccessKey) {
  console.error('Missing R2 environment variables');
  process.exit(1);
}

// Create S3 client for R2
export const r2Client = new S3Client({
  region: 'auto',
  endpoint: r2Endpoint,
  credentials: {
    accessKeyId: r2AccessKeyId,
    secretAccessKey: r2SecretAccessKey,
  },
});

export const bucketName = r2BucketName;
export const publicUrl = r2PublicUrl;

/**
 * Generate a public URL for an object
 */
export function getPublicUrl(key: string): string {
  if (publicUrl) {
    return `${publicUrl}/${key}`;
  }
  // Fallback to R2 dev URL format
  return `${r2Endpoint}/${bucketName}/${key}`;
}

/**
 * Generate a presigned URL for uploading
 */
export async function generateUploadUrl(
  key: string,
  contentType: string,
  expiresIn: number = 300
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    ContentType: contentType,
  });

  return await getSignedUrl(r2Client, command, { expiresIn });
}

/**
 * Generate a presigned URL for downloading
 */
export async function generateDownloadUrl(
  key: string,
  expiresIn: number = 300
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  return await getSignedUrl(r2Client, command, { expiresIn });
}

/**
 * Delete an object from R2
 */
export async function deleteObject(key: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  await r2Client.send(command);
}

export default r2Client;