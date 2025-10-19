// ===== POST SERVICE =====

import { apiClient } from './api';
import { 
  Post, 
  CreatePostData, 
  ApiResponse, 
  PaginatedResponse 
} from '../types';

class PostService {
  private readonly baseUrl = '/api/posts';

  // ===== GET USER POSTS =====
  async getUserPosts(userId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/user/${userId}`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POST BY ID =====
  async getPost(postId: string): Promise<ApiResponse<Post>> {
    try {
      return await apiClient.get<ApiResponse<Post>>(`${this.baseUrl}/${postId}`);
    } catch (error) {
      throw error;
    }
  }

  // ===== CREATE POST =====
  async createPost(data: CreatePostData): Promise<ApiResponse<Post>> {
    try {
      return await apiClient.post<ApiResponse<Post>>(this.baseUrl, {
        content: data.content,
        images: data.images || [],
        location: data.location || ''
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== UPDATE POST =====
  async updatePost(postId: string, data: Partial<CreatePostData>, onProgress?: (progress: number) => void): Promise<ApiResponse<Post>> {
    try {
      const formData = new FormData();
      
      if (data.content !== undefined) {
        formData.append('content', data.content);
      }
      
      if (data.images && data.images.length > 0) {
        data.images.forEach((image) => {
          formData.append('images', image);
        });
      }

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent: any) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(progress);
          }
        },
      };

      return await apiClient.put<ApiResponse<Post>>(`${this.baseUrl}/${postId}`, formData, config);
    } catch (error) {
      throw error;
    }
  }

  // ===== DELETE POST =====
  async deletePost(postId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${postId}`);
    } catch (error) {
      throw error;
    }
  }

  // ===== LIKE POST =====
  async likePost(postId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${postId}/like`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNLIKE POST =====
  async unlikePost(postId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${postId}/like`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET FEED =====
  async getFeed(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/feed`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET TRENDING POSTS =====
  async getTrendingPosts(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/trending`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET EXPLORE POSTS =====
  async getExplorePosts(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/explore`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== SEARCH POSTS =====
  async searchPosts(query: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/search`,
        {
          params: { q: query, page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POSTS BY HASHTAG =====
  async getPostsByHashtag(hashtag: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/hashtag/${hashtag}`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POSTS BY LOCATION =====
  async getPostsByLocation(location: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/location/${location}`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== SAVE POST =====
  async savePost(postId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${postId}/save`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNSAVE POST =====
  async unsavePost(postId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${postId}/save`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET SAVED POSTS =====
  async getSavedPosts(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Post>> {
    try {
      return await apiClient.get<PaginatedResponse<Post>>(
        `${this.baseUrl}/saved`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== REPORT POST =====
  async reportPost(postId: string, reason: string, description?: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${postId}/report`, {
        reason,
        description,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== SHARE POST =====
  async sharePost(postId: string, platform: 'facebook' | 'twitter' | 'instagram' | 'copy'): Promise<ApiResponse<{ url: string }>> {
    try {
      return await apiClient.post<ApiResponse<{ url: string }>>(`${this.baseUrl}/${postId}/share`, {
        platform,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POST ANALYTICS =====
  async getPostAnalytics(postId: string): Promise<ApiResponse<{
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    reach: number;
    impressions: number;
  }>> {
    try {
      return await apiClient.get<ApiResponse<{
        views: number;
        likes: number;
        comments: number;
        shares: number;
        saves: number;
        reach: number;
        impressions: number;
      }>>(`${this.baseUrl}/${postId}/analytics`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POST LIKES =====
  async getPostLikes(postId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<{
    id: string;
    user: {
      id: string;
      username: string;
      avatar?: string;
    };
    createdAt: string;
  }>> {
    try {
      return await apiClient.get<PaginatedResponse<{
        id: string;
        user: {
          id: string;
          username: string;
          avatar?: string;
        };
        createdAt: string;
      }>>(
        `${this.baseUrl}/${postId}/likes`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }
}

// ===== SINGLETON INSTANCE =====

export const postService = new PostService();

// ===== EXPORT CLASS =====

export { PostService };
