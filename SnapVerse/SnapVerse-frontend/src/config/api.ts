// ===== API CONFIGURATION =====

export const API_CONFIG = {
  // Base URL for API requests
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Default headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  
  // File upload configuration
  UPLOAD: {
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm', 'video/ogg'],
    MAX_FILES_PER_UPLOAD: 10,
  },
  
  // Pagination defaults
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
  },
  
  // Retry configuration
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000, // 1 second
    BACKOFF_FACTOR: 2,
  },
  
  // Cache configuration
  CACHE: {
    ENABLED: true,
    TTL: 5 * 60 * 1000, // 5 minutes
    MAX_SIZE: 100,
  },
  
  // Endpoints
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/api/auth/login',
      REGISTER: '/api/auth/register',
      LOGOUT: '/api/auth/logout',
      REFRESH: '/api/auth/refresh',
      FORGOT_PASSWORD: '/api/auth/forgot-password',
      RESET_PASSWORD: '/api/auth/reset-password',
      VERIFY_EMAIL: '/api/auth/verify-email',
    },
    USERS: {
      PROFILE: '/api/users/profile',
      SEARCH: '/api/users/search',
      FOLLOW: '/api/users/:id/follow',
      FOLLOWERS: '/api/users/:id/followers',
      FOLLOWING: '/api/users/:id/following',
      AVATAR: '/api/users/avatar',
    },
    POSTS: {
      LIST: '/api/posts',
      CREATE: '/api/posts',
      DETAIL: '/api/posts/:id',
      UPDATE: '/api/posts/:id',
      DELETE: '/api/posts/:id',
      LIKE: '/api/posts/:id/like',
      FEED: '/api/posts/feed',
      EXPLORE: '/api/posts/explore',
      TRENDING: '/api/posts/trending',
    },
    COMMENTS: {
      LIST: '/api/comments/post/:postId',
      CREATE: '/api/comments',
      UPDATE: '/api/comments/:id',
      DELETE: '/api/comments/:id',
      LIKE: '/api/comments/:id/like',
      REPLIES: '/api/comments/:id/replies',
    },
    MESSAGES: {
      CHATS: '/api/messages/chats',
      MESSAGES: '/api/messages/:chatId',
      SEND: '/api/messages',
      MARK_READ: '/api/messages/:id/read',
    },
    NOTIFICATIONS: {
      LIST: '/api/notifications',
      MARK_READ: '/api/notifications/:id/read',
      MARK_ALL_READ: '/api/notifications/read-all',
      UNREAD_COUNT: '/api/notifications/unread-count',
    },
    SEARCH: {
      GLOBAL: '/api/search',
      USERS: '/api/search/users',
      POSTS: '/api/search/posts',
      HASHTAGS: '/api/search/hashtags',
    },
    HEALTH: '/api/health',
  },
} as const;

// ===== ENVIRONMENT CONFIGURATION =====

export const ENV_CONFIG = {
  // Development
  DEVELOPMENT: {
    API_URL: 'http://localhost:5000',
    DEBUG: true,
    LOG_LEVEL: 'debug',
  },
  
  // Production
  PRODUCTION: {
    API_URL: process.env.REACT_APP_API_URL || 'https://api.snapverse.com',
    DEBUG: false,
    LOG_LEVEL: 'error',
  },
  
  // Test
  TEST: {
    API_URL: 'http://localhost:5000',
    DEBUG: true,
    LOG_LEVEL: 'debug',
  },
} as const;

// ===== GET CURRENT ENVIRONMENT =====

export const getCurrentEnvironment = () => {
  const env = process.env.NODE_ENV || 'development';
  return ENV_CONFIG[env.toUpperCase() as keyof typeof ENV_CONFIG] || ENV_CONFIG.DEVELOPMENT;
};

// ===== API URL BUILDER =====

export const buildApiUrl = (endpoint: string, params?: Record<string, string | number>): string => {
  let url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
    });
  }
  
  return url;
};

// ===== REQUEST CONFIGURATION =====

export const getRequestConfig = (overrides?: any) => {
  const env = getCurrentEnvironment();
  
  return {
    baseURL: env.API_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: API_CONFIG.DEFAULT_HEADERS,
    ...overrides,
  };
};

// ===== VALIDATION HELPERS =====

export const validateFileUpload = (file: File): { valid: boolean; error?: string } => {
  // Check file size
  if (file.size > API_CONFIG.UPLOAD.MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size must be less than ${API_CONFIG.UPLOAD.MAX_FILE_SIZE / (1024 * 1024)}MB`,
    };
  }
  
  // Check file type
  const isImage = API_CONFIG.UPLOAD.ALLOWED_IMAGE_TYPES.includes(file.type as any);
  const isVideo = API_CONFIG.UPLOAD.ALLOWED_VIDEO_TYPES.includes(file.type as any);
  
  if (!isImage && !isVideo) {
    return {
      valid: false,
      error: 'File type not supported. Please upload an image or video.',
    };
  }
  
  return { valid: true };
};

export const validatePaginationParams = (page?: number, limit?: number) => {
  const validPage = Math.max(1, page || API_CONFIG.PAGINATION.DEFAULT_PAGE);
  const validLimit = Math.min(
    API_CONFIG.PAGINATION.MAX_LIMIT,
    Math.max(1, limit || API_CONFIG.PAGINATION.DEFAULT_LIMIT)
  );
  
  return { page: validPage, limit: validLimit };
};

// ===== ERROR MESSAGES =====

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  TIMEOUT_ERROR: 'Request timeout. Please try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  FILE_TOO_LARGE: 'File is too large. Please choose a smaller file.',
  INVALID_FILE_TYPE: 'Invalid file type. Please choose a supported file format.',
} as const;

// ===== SUCCESS MESSAGES =====

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  REGISTER_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Successfully logged out!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  POST_CREATED: 'Post created successfully!',
  POST_UPDATED: 'Post updated successfully!',
  POST_DELETED: 'Post deleted successfully!',
  COMMENT_CREATED: 'Comment added successfully!',
  COMMENT_UPDATED: 'Comment updated successfully!',
  COMMENT_DELETED: 'Comment deleted successfully!',
  FOLLOW_SUCCESS: 'User followed successfully!',
  UNFOLLOW_SUCCESS: 'User unfollowed successfully!',
  MESSAGE_SENT: 'Message sent successfully!',
} as const;
