// ===== COMMENT SERVICE =====

import { apiClient } from './api';
import { 
  Comment, 
  CreateCommentData, 
  ApiResponse, 
  PaginatedResponse 
} from '../types';

class CommentService {
  private readonly baseUrl = '/api/comments';

  // ===== GET COMMENTS =====
  async getComments(postId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/post/${postId}`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== CREATE COMMENT =====
  async createComment(data: CreateCommentData): Promise<ApiResponse<Comment>> {
    try {
      return await apiClient.post<ApiResponse<Comment>>(this.baseUrl, data);
    } catch (error) {
      throw error;
    }
  }

  // ===== UPDATE COMMENT =====
  async updateComment(commentId: string, content: string): Promise<ApiResponse<Comment>> {
    try {
      return await apiClient.put<ApiResponse<Comment>>(`${this.baseUrl}/${commentId}`, {
        content,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== DELETE COMMENT =====
  async deleteComment(commentId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${commentId}`);
    } catch (error) {
      throw error;
    }
  }

  // ===== LIKE COMMENT =====
  async likeComment(commentId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${commentId}/like`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNLIKE COMMENT =====
  async unlikeComment(commentId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${commentId}/like`);
    } catch (error) {
      throw error;
    }
  }

  // ===== REPLY TO COMMENT =====
  async replyToComment(commentId: string, content: string): Promise<ApiResponse<Comment>> {
    try {
      return await apiClient.post<ApiResponse<Comment>>(`${this.baseUrl}/${commentId}/reply`, {
        content,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET COMMENT REPLIES =====
  async getCommentReplies(commentId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/${commentId}/replies`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET COMMENT LIKES =====
  async getCommentLikes(commentId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<{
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
        `${this.baseUrl}/${commentId}/likes`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== REPORT COMMENT =====
  async reportComment(commentId: string, reason: string, description?: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${commentId}/report`, {
        reason,
        description,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET USER COMMENTS =====
  async getUserComments(userId: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/user/${userId}`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET RECENT COMMENTS =====
  async getRecentComments(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/recent`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== GET POPULAR COMMENTS =====
  async getPopularComments(page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/popular`,
        {
          params: { page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== SEARCH COMMENTS =====
  async searchComments(query: string, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Comment>> {
    try {
      return await apiClient.get<PaginatedResponse<Comment>>(
        `${this.baseUrl}/search`,
        {
          params: { q: query, page, limit }
        }
      );
    } catch (error) {
      throw error;
    }
  }

  // ===== PIN COMMENT =====
  async pinComment(commentId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${commentId}/pin`);
    } catch (error) {
      throw error;
    }
  }

  // ===== UNPIN COMMENT =====
  async unpinComment(commentId: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete<ApiResponse>(`${this.baseUrl}/${commentId}/pin`);
    } catch (error) {
      throw error;
    }
  }

  // ===== GET COMMENT ANALYTICS =====
  async getCommentAnalytics(commentId: string): Promise<ApiResponse<{
    likes: number;
    replies: number;
    views: number;
    shares: number;
  }>> {
    try {
      return await apiClient.get<ApiResponse<{
        likes: number;
        replies: number;
        views: number;
        shares: number;
      }>>(`${this.baseUrl}/${commentId}/analytics`);
    } catch (error) {
      throw error;
    }
  }

  // ===== MENTION USER =====
  async mentionUser(commentId: string, userId: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/${commentId}/mention`, {
        userId,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET MENTIONS =====
  async getMentions(page: number = 1, limit: number = 20): Promise<PaginatedResponse<{
    id: string;
    comment: Comment;
    post: {
      id: string;
      content: string;
      images?: string[];
    };
    createdAt: string;
  }>> {
    try {
      return await apiClient.get<PaginatedResponse<{
        id: string;
        comment: Comment;
        post: {
          id: string;
          content: string;
          images?: string[];
        };
        createdAt: string;
      }>>(
        `${this.baseUrl}/mentions`,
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

export const commentService = new CommentService();

// ===== EXPORT CLASS =====

export { CommentService };

