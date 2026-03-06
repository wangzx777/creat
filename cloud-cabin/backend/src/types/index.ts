// ========================================
// User Types
// ========================================
export interface User {
  id: number;
  email: string;
  name: string;
  avatar_url?: string;
  status_type: 'focus' | 'relax' | 'eat' | 'sleep' | 'music';
  status_text: string;
  battery_level: number;
  created_at: string;
}

// ========================================
// Cabin Status Types
// ========================================
export interface CabinStatus {
  id: number;
  status_type: 'focus' | 'relax' | 'eat' | 'sleep' | 'music';
  status_text: string;
  battery_level: number;
  exam_date: string;
  meet_date: string;
  daily_tip: string;
  daily_mood: string;
  together_days: number;
  weekly_companion_hours: number;
  trend_percent: number;
  last_sync_at: string;
  sync_count: number;
  is_syncing: boolean;
  updated_at: string;
}

// ========================================
// Memory Types
// ========================================
export interface Memory {
  id: number;
  image_url: string;
  description: string;
  tags: string[];
  x: number;
  y: number;
  width: number;
  height: number;
  media_type: 'image' | 'gif' | 'video';
  is_favorite: boolean;
  happened_at: string;
  created_at: string;
}

export interface CreateMemoryInput {
  description: string;
  tags: string[];
  media_type: 'image' | 'gif' | 'video';
  is_favorite?: boolean;
  happened_at: string;
}

// ========================================
// Mood History Types
// ========================================
export interface MoodHistory {
  id: number;
  day_of_week: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  value: number;
  label: string;
  recorded_at: string;
}

// ========================================
// Coupon Types
// ========================================
export interface Coupon {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
  is_redeemed: boolean;
  redeemed_at?: string;
  created_at: string;
}

// ========================================
// Upload Types
// ========================================
export interface UploadResult {
  url: string;
  key: string;
  contentType: string;
  size: number;
}

export interface PresignedUrlResponse {
  uploadUrl: string;
  accessUrl: string;
  key: string;
}

// ========================================
// Admin Auth Types
// ========================================
export interface AdminUser {
  id: string;
  username: string;
  created_at: string;
}

export interface JWTPayload {
  userId: string;
  username: string;
  iat: number;
  exp: number;
}

// ========================================
// API Response Types
// ========================================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ========================================
// Query Params Types
// ========================================
export interface PaginationParams {
  page?: number;
  limit?: number;
  orderBy?: string;
  order?: 'asc' | 'desc';
}

export interface MemoryFilter extends PaginationParams {
  tag?: string;
  isFavorite?: boolean;
  startDate?: string;
  endDate?: string;
}
