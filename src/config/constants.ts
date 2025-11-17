/**
 * Application configuration constants
 */

// File Upload Configuration
export const FILE_CONFIG = {
  MAX_SIZE: 100 * 1024 * 1024, // 100MB
  CHUNK_SIZE: 1024 * 1024, // 1MB for chunked uploads
  ALLOWED_EXTENSIONS: [] as string[], // Empty means all allowed
} as const;

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  WS_URL: import.meta.env.VITE_WS_URL || "http://localhost:3000",
  TIMEOUT: 30000, // 30 seconds
  MAX_FILE_SIZE: FILE_CONFIG.MAX_SIZE,
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER: "user",
  THEME: "theme",
} as const;

// Routes
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  FOLDER: (folderId: string) => `/dashboard/folder/${folderId}`,
} as const;

// Permissions Display Names
export const PERMISSION_LABELS: Record<string, string> = {
  view: "Can View",
  edit: "Can Edit",
  delete: "Can Delete",
  share: "Can Share",
  manage: "Full Access",
} as const;

// File Icons by MIME Type
export const FILE_ICONS: Record<string, string> = {
  "image/*": "🖼️",
  "video/*": "🎥",
  "audio/*": "🎵",
  "application/pdf": "📄",
  "application/zip": "🗜️",
  "text/*": "📝",
  default: "📎",
} as const;

// UI Constants
export const UI_CONFIG = {
  TOAST_DURATION: 5000, // 5 seconds
  DEBOUNCE_DELAY: 300, // 300ms for search
  ANIMATION_DURATION: 200, // 200ms for transitions
  MAX_FILENAME_LENGTH: 50,
} as const;

// Validation Rules
export const VALIDATION = {
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MESSAGE: "Please enter a valid email address",
  },
  PASSWORD: {
    MIN_LENGTH: 6,
    MESSAGE: "Password must be at least 6 characters",
  },
  FOLDER_NAME: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 255,
    MESSAGE: "Folder name must be between 1 and 255 characters",
  },
} as const;
