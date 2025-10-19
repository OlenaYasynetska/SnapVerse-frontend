// ===== AUTH SERVICE =====

import { apiClient } from './api';
import { 
  LoginData, 
  RegisterData, 
  AuthResponse, 
  User, 
  ApiResponse 
} from '../types';

class AuthService {
  private readonly baseUrl = '/api/auth';

  // ===== LOGIN =====
  async login(data: LoginData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(`${this.baseUrl}/login`, data);
      
      if (response.status === 'success' && response.token) {
        // Сохраняем токен
        apiClient.setAuthToken(response.token);
        
        // Сохраняем пользователя в localStorage
        if (response.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // ===== REGISTER =====
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(`${this.baseUrl}/register`, data);
      
      if (response.status === 'success' && response.token) {
        // Сохраняем токен
        apiClient.setAuthToken(response.token);
        
        // Сохраняем пользователя в localStorage
        if (response.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // ===== LOGOUT =====
  async logout(): Promise<void> {
    try {
      // Очищаем токен и пользователя
      apiClient.clearAuthToken();
      localStorage.removeItem('user');
      
      // Опционально: отправляем запрос на сервер для инвалидации токена
      // await apiClient.post(`${this.baseUrl}/logout`);
    } catch (error) {
      // Даже если запрос на сервер не удался, очищаем локальные данные
      apiClient.clearAuthToken();
      localStorage.removeItem('user');
      throw error;
    }
  }

  // ===== REFRESH TOKEN =====
  async refreshToken(): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(`${this.baseUrl}/refresh`);
      
      if (response.status === 'success' && response.token) {
        apiClient.setAuthToken(response.token);
        
        if (response.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }
      }
      
      return response;
    } catch (error) {
      // Если refresh не удался, очищаем данные
      this.logout();
      throw error;
    }
  }

  // ===== FORGOT PASSWORD =====
  async forgotPassword(email: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/forgot-password`, { email });
    } catch (error) {
      throw error;
    }
  }

  // ===== RESET PASSWORD =====
  async resetPassword(token: string, password: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/reset-password`, {
        token,
        password,
      });
    } catch (error) {
      throw error;
    }
  }

  // ===== VERIFY EMAIL =====
  async verifyEmail(token: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/verify-email`, { token });
    } catch (error) {
      throw error;
    }
  }

  // ===== RESEND VERIFICATION =====
  async resendVerification(email: string): Promise<ApiResponse> {
    try {
      return await apiClient.post<ApiResponse>(`${this.baseUrl}/resend-verification`, { email });
    } catch (error) {
      throw error;
    }
  }

  // ===== GET CURRENT USER =====
  getCurrentUser(): User | null {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        return JSON.parse(userStr);
      }
      return null;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      return null;
    }
  }

  // ===== CHECK AUTH STATUS =====
  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    const user = this.getCurrentUser();
    return !!(token && user);
  }

  // ===== GET TOKEN =====
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ===== VALIDATE TOKEN =====
  async validateToken(): Promise<boolean> {
    try {
      if (!this.isAuthenticated()) {
        return false;
      }

      // Проверяем токен через health check или специальный endpoint
      await apiClient.healthCheck();
      return true;
    } catch (error) {
      // Если токен недействителен, очищаем данные
      this.logout();
      return false;
    }
  }

  // ===== AUTO LOGIN =====
  async autoLogin(): Promise<User | null> {
    try {
      if (!this.isAuthenticated()) {
        return null;
      }

      // Проверяем валидность токена
      const isValid = await this.validateToken();
      if (!isValid) {
        return null;
      }

      return this.getCurrentUser();
    } catch (error) {
      console.error('Auto login failed:', error);
      return null;
    }
  }

  // ===== UPDATE USER DATA =====
  updateUserData(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // ===== CLEAR AUTH DATA =====
  clearAuthData(): void {
    apiClient.clearAuthToken();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  // ===== GET AUTH HEADERS =====
  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    if (token) {
      return {
        Authorization: `Bearer ${token}`,
      };
    }
    return {};
  }
}

// ===== SINGLETON INSTANCE =====

export const authService = new AuthService();

// ===== EXPORT CLASS =====

export { AuthService };

