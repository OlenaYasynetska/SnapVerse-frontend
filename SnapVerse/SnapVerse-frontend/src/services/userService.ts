// ===== USER SERVICE =====

import { apiClient } from './api';
import { 
  User, 
  UserProfile, 
  ApiResponse, 
  PaginatedResponse 
} from '../types';

class UserService {
  private readonly baseUrl = '/api/users';

  // ===== GET USER PROFILE =====
  async getProfile(userId?: string): Promise<ApiResponse<UserProfile>> {
    try {
      const url = userId ? `${this.baseUrl}/${userId}` : `${this.baseUrl}/profile`;
      return await apiClient.get<ApiResponse<UserProfile>>(url);
    } catch (error) {
      throw error;
    }
  }

  // ===== UPDATE PROFILE =====
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    try {
      return await apiClient.put<ApiResponse<User>>(`${this.baseUrl}/profile`, data);
    } catch (error) {
      throw error;
    }
  }

  // ===== UPLOAD AVATAR =====
  async uploadAvatar(file: File, onProgress?: (progress: number) => void): Promise<ApiResponse<{ avatar: string }>> {
    try {
      return await apiClient.uploadFile<ApiResponse<{ avatar: string }>>(
        `${this.baseUrl}/avatar`,
        file,
        onProgress
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== DELETE AVATAR =====
  async deleteAvatar(): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/avatar`);
    } catch (error) {
      throw error;
    }
  }

  // ===== FOLLOW USER =====
  async followUser(userId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${userId}/follow`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNFOLLOW USER =====
  async unfollowUser(userId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${userId}/follow`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET FOLLOWERS =====
  async getFollowers(userId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<User>> {
    try {
      return await apiClient.get<PaginatedResponse<User>>(
        `${this.baseUrl}/${userId}/followers`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET FOLLOWING =====
  async getFollowing(userId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<User>> {
    try {
      return await apiClient.get<PaginatedResponse<User>>(
        `${this.baseUrl}/${userId}/following`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== SEARCH USERS =====
  async searchUsers(query: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<User>> {
    try {
      return await apiClient.get<PaginatedResponse<User>>(
        `${this.baseUrl}/search`,
        {
          params: { q: query, page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET SUGGESTED USERS =====
  async getSuggestedUsers(limit: number = 10): Promise<ApiResponse<User[]>> {
    try {
      return await apiClient.get<ApiResponse<User[]>>(
        `${this.baseUrl}/suggested`,
        {
          params: { limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET USER STATS =====
  async getUserStats(userId: string): Promise<ApiResponse<{
    postsCount: number;
    followersCount: number;
    followingCount: number;
    likesCount: number;
  }>> {
    try {
      return await apiClient.get<ApiResponse<{
        postsCount: number;
        followersCount: number;
        followingCount: number;
        likesCount: number;
      }>>(`${this.baseUrl}/${userId}/stats`);
    } catch (error) {
      throw error;
    }
  }

  // ===== BLOCK USER =====
  async blockUser(userId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${userId}/block`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNBLOCK USER =====
  async unblockUser(userId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${userId}/block`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET BLOCKED USERS =====
  async getBlockedUsers(page: number = 1, limit: number = 20): Promise<PaginatedResponse<User>> {
    try {
      return await apiClient.get<PaginatedResponse<User>>(
        `${this.baseUrl}/blocked`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== REPORT USER =====
  async reportUser(userId: string, reason: string, description?: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${userId}/report`, {
        reason,
        description,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET USER ACTIVITY =====
  async getUserActivity(userId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<{
    id: string;
    type: 'post' | 'comment' | 'like' | 'follow';
    description: string;
    createdAt: string;
    data?: any;
  }>> {
    try {
      return await apiClient.get<PaginatedResponse<{
        id: string;
        type: 'post' | 'comment' | 'like' | 'follow';
        description: string;
        createdAt: string;
        data?: any;
      }>>(
        `${this.baseUrl}/${userId}/activity`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== UPDATE PRIVACY SETTINGS =====
  async updatePrivacySettings(settings: {
    profileVisibility: 'public' | 'private' | 'friends';
    showOnlineStatus: boolean;
    allowMessages: 'everyone' | 'friends' | 'none';
    showEmail: boolean;
    showPhone: boolean;
  }): Promise<ApiResponse> {
    try {
      return await apiClient.put<ApiResponse>(`${this.baseUrl}/privacy`, settings);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET PRIVACY SETTINGS =====
  async getPrivacySettings(): Promise<ApiResponse<{
    profileVisibility: 'public' | 'private' | 'friends';
    showOnlineStatus: boolean;
    allowMessages: 'everyone' | 'friends' | 'none';
    showEmail: boolean;
    showPhone: boolean;
  }>> {
    try {
      return await apiClient.get<ApiResponse<{
        profileVisibility: 'public' | 'private' | 'friends';
        showOnlineStatus: boolean;
        allowMessages: 'everyone' | 'friends' | 'none';
        showEmail: boolean;
        showPhone: boolean;
      }>>(`${this.baseUrl}/privacy`);
    } catch (error) {
      throw error;
    }
  }

  // ===== DEACTIVATE ACCOUNT =====
  async deactivateAccount(password: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/deactivate`, { password });
    } catch (error) {
      throw error;
    }
  }

  // ===== DELETE ACCOUNT =====
  async deleteAccount(password: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/account`, { 
        data: { password } 
      });
    } catch (error) {
      throw error;
    }
  }
}

// ===== SINGLETON INSTANCE =====

export const userService = new UserService();

// ===== EXPORT CLASS =====

export { UserService };

