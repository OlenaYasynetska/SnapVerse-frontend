// ===== SERVICES EXPORT =====

// API Client
export { apiClient, ApiClient } from './api';
export type { ApiConfig, RequestConfig, ApiError, ApiErrorResponse } from './api';

// Import for internal use
import { apiClient } from './api';

// Auth Service
export { authService, AuthService } from './authService';

// User Service
export { userService, UserService } from './userService';

// Post Service
export { postService, PostService } from './postService';

// Comment Service
export { commentService, CommentService } from './commentService';

// ===== SERVICE FACTORY =====

import { 
  authService, 
  userService, 
  postService, 
  commentService 
} from './index';

/**
 * Service factory for easy access to all services
 */
export const services = {
  auth: authService,
  user: userService,
  post: postService,
  comment: commentService,
} as const;

// ===== SERVICE INITIALIZATION =====

/**
 * Initialize all services
 * This can be used to set up global configurations, interceptors, etc.
 */
export const initializeServices = () => {
  // Set up global error handling
  const handleGlobalError = (error: any) => {
    console.error('Service error:', error);
    
    // Handle authentication errors
    if (error.status === 401) {
      authService.logout();
      // Redirect to login page
      window.location.href = '/login';
    }
    
    // Handle network errors
    if (error.status === 0) {
      // Show network error message
      console.error('Network error - please check your connection');
    }
  };

  // Add global error handler to all services
  // This would be implemented in each service if needed
  
  console.log('Services initialized successfully');
};

// ===== SERVICE UTILITIES =====

/**
 * Check if all services are ready
 */
export const areServicesReady = (): boolean => {
  return !!(
    authService &&
    userService &&
    postService &&
    commentService
  );
};

/**
 * Get service health status
 */
export const getServicesHealth = async () => {
  try {
    const health = await apiClient.healthCheck();
    return {
      api: health.status === 'success',
      auth: authService.isAuthenticated(),
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      api: false,
      auth: false,
      error: error,
      timestamp: new Date().toISOString(),
    };
  }
};

// ===== DEFAULT EXPORT =====

export default services;
