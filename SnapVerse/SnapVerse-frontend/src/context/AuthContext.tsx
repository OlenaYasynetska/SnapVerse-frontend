import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthUser, LoginCredentials, SignupData } from '../types/user';
import { authService } from '../services/authService';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (userData: SignupData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const user = authService.getCurrentUser();
        if (user) {
          // Преобразуем User в AuthUser, добавляя недостающие поля
          const authUser: AuthUser = {
            ...user,
            token: authService.getToken() || '',
            followersCount: user.followers?.length || 0,
            followingCount: user.following?.length || 0,
            postsCount: 0,
            fullName: user.username, // Временно используем username как fullName
            createdAt: user.createdAt || new Date().toISOString(),
            updatedAt: user.updatedAt || new Date().toISOString()
          };
          setUser(authUser);
        } else {
          authService.clearAuthData();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authService.clearAuthData();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      const response = await authService.login(credentials);
      
      if (response.status === 'success' && response.user) {
        // Преобразуем User в AuthUser
        const authUser: AuthUser = {
          ...response.user,
          token: response.token || '',
          followersCount: response.user.followers?.length || 0,
          followingCount: response.user.following?.length || 0,
          postsCount: 0,
          fullName: response.user.username,
          createdAt: response.user.createdAt || new Date().toISOString(),
          updatedAt: response.user.updatedAt || new Date().toISOString()
        };
        setUser(authUser);
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: SignupData) => {
    try {
      setIsLoading(true);
      // Преобразуем SignupData в RegisterData
      const registerData = {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        confirmPassword: userData.password // Используем тот же пароль
      };
      const response = await authService.register(registerData);
      
      if (response.status === 'success' && response.user) {
        // Преобразуем User в AuthUser
        const authUser: AuthUser = {
          ...response.user,
          token: response.token || '',
          followersCount: response.user.followers?.length || 0,
          followingCount: response.user.following?.length || 0,
          postsCount: 0,
          fullName: userData.fullName,
          createdAt: response.user.createdAt || new Date().toISOString(),
          updatedAt: response.user.updatedAt || new Date().toISOString()
        };
        setUser(authUser);
      } else {
        throw new Error('Signup failed');
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.clearAuthData();
    setUser(null);
  };

  const updateUser = (userData: Partial<AuthUser>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      authService.updateUserData(updatedUser);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
