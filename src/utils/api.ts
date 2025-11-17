/**
 * API utility functions for file operations
 * Uses Redux/RTK Query where possible, with helpers for special cases like upload progress
 */

import { API_CONFIG } from '../config/constants';
import { formatFileSize } from './helpers';

/**
 * Upload a file with progress tracking
 * Note: This uses XHR instead of fetch/RTK Query to support progress tracking
 */
export async function uploadFileWithProgress(
  file: File,
  options: {
    folderId?: string;
    isPublic?: boolean;
    accessToken?: string;
    onProgress?: (progress: number) => void;
  }
): Promise<any> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    // Track upload progress
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable && options.onProgress) {
        const progress = (e.loaded / e.total) * 100;
        options.onProgress(progress);
      }
    });

    // Handle completion
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          resolve(xhr.responseText);
        }
      } else {
        reject(new Error(`Upload failed: ${xhr.status}`));
      }
    });

    // Handle errors
    xhr.addEventListener('error', () => {
      reject(new Error('Upload failed'));
    });

    xhr.addEventListener('abort', () => {
      reject(new Error('Upload aborted'));
    });

    // Prepare request
    xhr.open('POST', `${API_CONFIG.BASE_URL}/files/upload`);
    
    if (options.accessToken) {
      xhr.setRequestHeader('Authorization', `Bearer ${options.accessToken}`);
    }

    // Prepare form data
    const formData = new FormData();
    formData.append('file', file);
    if (options.folderId) {
      formData.append('folderId', options.folderId);
    }
    if (options.isPublic !== undefined) {
      formData.append('isPublic', String(options.isPublic));
    }

    // Send request
    xhr.send(formData);
  });
}

/**
 * Validate file before upload
 */
export function validateFile(file: File, maxSize?: number): {
  valid: boolean;
  error?: string;
} {
  const maxFileSize = maxSize || API_CONFIG.MAX_FILE_SIZE || 100 * 1024 * 1024;

  if (file.size > maxFileSize) {
    return {
      valid: false,
      error: `File size exceeds ${formatFileSize(maxFileSize)}`,
    };
  }

  return { valid: true };
}

/**
 * Handle API error and return user-friendly message
 */
export function getErrorMessage(error: any): string {
  if (error?.data?.message) {
    return Array.isArray(error.data.message)
      ? error.data.message.join(', ')
      : error.data.message;
  }

  if (error?.message) {
    return error.message;
  }

  if (error?.status) {
    const statusMessages: Record<number, string> = {
      400: 'Bad request',
      401: 'Unauthorized',
      403: 'Forbidden',
      404: 'Not found',
      409: 'Conflict',
      500: 'Server error',
    };
    return statusMessages[error.status] || `Error: ${error.status}`;
  }

  return 'An unexpected error occurred';
}

