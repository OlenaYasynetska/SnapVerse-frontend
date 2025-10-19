// ===== API TYPES =====

// Базовые типы ответов API
export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
}

export interface AuthResponse extends ApiResponse {
  token?: string;
  user?: User;
}

// ===== USER TYPES =====

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  followers?: string[];
  following?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfile extends User {
  postsCount?: number;
  followersCount?: number;
  followingCount?: number;
  isFollowing?: boolean;
}

// ===== POST TYPES =====

export interface Post {
  id: string;
  content: string;
  images?: string[];
  author: User;
  location?: string;
  likes: string[];
  comments: Comment[];
  isBookmarked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostData {
  content: string;
  images?: string[];
  location?: string;
}

export interface UpdatePostData {
  content?: string;
  images?: File[];
}

// ===== COMMENT TYPES =====

export interface Comment {
  id: string;
  content: string;
  author: User;
  post: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentData {
  content: string;
  postId: string;
}

// ===== MESSAGE TYPES =====

export interface Message {
  id: string;
  content: string;
  sender: User;
  receiver: User;
  createdAt: string;
  readAt?: string;
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface SendMessageData {
  content: string;
  receiverId: string;
}

// ===== NOTIFICATION TYPES =====

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'message';
  from: User;
  to: string;
  post?: string;
  message?: string;
  read: boolean;
  createdAt: string;
}

// ===== FOLLOW TYPES =====

export interface FollowData {
  followerId: string;
  followingId: string;
}

// ===== SEARCH TYPES =====

export interface SearchResult {
  users: User[];
  posts: Post[];
}

export interface SearchParams {
  query: string;
  type?: 'users' | 'posts' | 'all';
  limit?: number;
  offset?: number;
}

// ===== AUTH TYPES =====

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ===== FORM TYPES =====

export interface FormErrors {
  [key: string]: string;
}

export interface FormState<T> {
  data: T;
  errors: FormErrors;
  isSubmitting: boolean;
  isValid: boolean;
}

// ===== COMPONENT PROPS TYPES =====

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends BaseComponentProps {
  type?: 'text' | 'email' | 'password' | 'file' | 'search';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

// ===== ROUTE TYPES =====

export interface RouteConfig {
  path: string;
  component: React.ComponentType;
  exact?: boolean;
  protected?: boolean;
  title?: string;
}

// ===== CONTEXT TYPES =====

export interface AuthContextType {
  authState: AuthState;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// ===== UTILITY TYPES =====

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface PaginationParams {
  page: number;
  limit: number;
  total?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// ===== FILE TYPES =====

export interface FileUpload {
  file: File;
  preview?: string;
  progress?: number;
  error?: string;
}

export interface ImageUpload extends FileUpload {
  type: 'image';
  dimensions?: {
    width: number;
    height: number;
  };
}

// ===== ERROR TYPES =====

export interface AppError {
  code: string;
  message: string;
  details?: any;
}

export interface ValidationError {
  field: string;
  message: string;
}

// ===== EVENT TYPES =====

export interface CustomEvent<T = any> {
  type: string;
  payload: T;
  timestamp: number;
}

// ===== STORAGE TYPES =====

export interface StorageItem<T = any> {
  key: string;
  value: T;
  expires?: number;
}

// ===== API CONFIG TYPES =====

export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers: Record<string, string>;
}

export interface RequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  url: string;
  data?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

// ===== RE-EXPORTS =====

// Re-export all types from other files
export * from './api';
export * from './components';
export * from './hooks';
export * from './context';
export * from './routing';