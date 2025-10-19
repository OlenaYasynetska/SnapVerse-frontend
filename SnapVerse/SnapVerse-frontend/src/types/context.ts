// ===== CONTEXT TYPES =====

import { 
  User, 
  Post, 
  Comment, 
  Message, 
  Chat, 
  Notification,
  LoginData,
  RegisterData,
  CreatePostData,
  CreateCommentData,
  SendMessageData,
  SearchParams,
  ApiResponse,
  LoadingState
} from './index';

// ===== AUTH CONTEXT =====

export interface AuthContextType {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  refreshToken: () => Promise<void>;
  clearError: () => void;

  // Utilities
  hasRole: (role: string) => boolean;
  hasPermission: (permission: string) => boolean;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}

// ===== THEME CONTEXT =====

export interface ThemeContextType {
  // State
  theme: 'light' | 'dark';
  systemTheme: 'light' | 'dark';
  isSystemTheme: boolean;

  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  useSystemTheme: () => void;

  // Utilities
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    warning: string;
    success: string;
    info: string;
  };
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: 'light' | 'dark' | 'system';
}

// ===== POST CONTEXT =====

export interface PostContextType {
  // State
  posts: Post[];
  currentPost: Post | null;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;

  // Actions
  loadPosts: () => Promise<void>;
  loadMorePosts: () => Promise<void>;
  refreshPosts: () => Promise<void>;
  createPost: (data: CreatePostData) => Promise<void>;
  updatePost: (postId: string, data: Partial<CreatePostData>) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  unlikePost: (postId: string) => Promise<void>;
  setCurrentPost: (post: Post | null) => void;
  clearError: () => void;
}

export interface PostProviderProps {
  children: React.ReactNode;
}

// ===== COMMENT CONTEXT =====

export interface CommentContextType {
  // State
  comments: Comment[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;

  // Actions
  loadComments: (postId: string) => Promise<void>;
  loadMoreComments: () => Promise<void>;
  createComment: (data: CreateCommentData) => Promise<void>;
  updateComment: (commentId: string, content: string) => Promise<void>;
  deleteComment: (commentId: string) => Promise<void>;
  likeComment: (commentId: string) => Promise<void>;
  unlikeComment: (commentId: string) => Promise<void>;
  clearError: () => void;
}

export interface CommentProviderProps {
  children: React.ReactNode;
  postId: string;
}

// ===== MESSAGE CONTEXT =====

export interface MessageContextType {
  // State
  chats: Chat[];
  currentChat: Chat | null;
  messages: Message[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
  unreadCount: number;

  // Actions
  loadChats: () => Promise<void>;
  loadChat: (chatId: string) => Promise<void>;
  loadMessages: (chatId: string) => Promise<void>;
  loadMoreMessages: () => Promise<void>;
  sendMessage: (data: SendMessageData) => Promise<void>;
  createChat: (userId: string) => Promise<Chat>;
  deleteChat: (chatId: string) => Promise<void>;
  markAsRead: (messageId: string) => Promise<void>;
  markChatAsRead: (chatId: string) => Promise<void>;
  setCurrentChat: (chat: Chat | null) => void;
  clearError: () => void;

  // Real-time
  connect: () => void;
  disconnect: () => void;
  isConnected: boolean;
}

export interface MessageProviderProps {
  children: React.ReactNode;
}

// ===== NOTIFICATION CONTEXT =====

export interface NotificationContextType {
  // State
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;

  // Actions
  loadNotifications: () => Promise<void>;
  loadMoreNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  clearError: () => void;

  // Real-time
  connect: () => void;
  disconnect: () => void;
  isConnected: boolean;
}

export interface NotificationProviderProps {
  children: React.ReactNode;
}

// ===== SEARCH CONTEXT =====

export interface SearchContextType {
  // State
  results: {
    users: User[];
    posts: Post[];
  };
  query: string;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;

  // Actions
  search: (params: SearchParams) => Promise<void>;
  loadMore: () => Promise<void>;
  clearResults: () => void;
  setQuery: (query: string) => void;
  clearError: () => void;
}

export interface SearchProviderProps {
  children: React.ReactNode;
}

// ===== USER CONTEXT =====

export interface UserContextType {
  // State
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;

  // Actions
  loadUsers: (params?: any) => Promise<void>;
  loadMoreUsers: () => Promise<void>;
  loadUser: (userId: string) => Promise<void>;
  updateUser: (userId: string, data: Partial<User>) => Promise<void>;
  followUser: (userId: string) => Promise<void>;
  unfollowUser: (userId: string) => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
  setCurrentUser: (user: User | null) => void;
  clearError: () => void;
}

export interface UserProviderProps {
  children: React.ReactNode;
}

// ===== MODAL CONTEXT =====

export interface ModalContextType {
  // State
  modals: {
    [key: string]: {
      isOpen: boolean;
      data?: any;
    };
  };

  // Actions
  openModal: (modalId: string, data?: any) => void;
  closeModal: (modalId: string) => void;
  toggleModal: (modalId: string, data?: any) => void;
  closeAllModals: () => void;

  // Utilities
  isModalOpen: (modalId: string) => boolean;
  getModalData: (modalId: string) => any;
}

export interface ModalProviderProps {
  children: React.ReactNode;
}

// ===== TOAST CONTEXT =====

export interface ToastContextType {
  // State
  toasts: Toast[];

  // Actions
  showToast: (toast: Omit<Toast, 'id'>) => void;
  hideToast: (toastId: string) => void;
  clearAllToasts: () => void;

  // Utilities
  success: (message: string, options?: ToastOptions) => void;
  error: (message: string, options?: ToastOptions) => void;
  warning: (message: string, options?: ToastOptions) => void;
  info: (message: string, options?: ToastOptions) => void;
}

export interface ToastProviderProps {
  children: React.ReactNode;
}

// ===== TOAST TYPES =====

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  action?: {
    label: string;
    onClick: () => void;
  };
  onClose?: () => void;
}

export interface ToastOptions {
  title?: string;
  duration?: number;
  position?: Toast['position'];
  action?: Toast['action'];
  onClose?: () => void;
}

// ===== LOADING CONTEXT =====

export interface LoadingContextType {
  // State
  loadingStates: {
    [key: string]: LoadingState;
  };

  // Actions
  setLoading: (key: string, state: LoadingState) => void;
  clearLoading: (key: string) => void;
  clearAllLoading: () => void;

  // Utilities
  isLoading: (key: string) => boolean;
  hasError: (key: string) => boolean;
  isSuccess: (key: string) => boolean;
}

export interface LoadingProviderProps {
  children: React.ReactNode;
}

// ===== ERROR CONTEXT =====

export interface ErrorContextType {
  // State
  errors: {
    [key: string]: string;
  };

  // Actions
  setError: (key: string, error: string) => void;
  clearError: (key: string) => void;
  clearAllErrors: () => void;

  // Utilities
  hasError: (key: string) => boolean;
  getError: (key: string) => string | undefined;
}

export interface ErrorProviderProps {
  children: React.ReactNode;
}

// ===== PREFERENCES CONTEXT =====

export interface PreferencesContextType {
  // State
  preferences: {
    theme: 'light' | 'dark' | 'system';
    language: string;
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    privacy: {
      profileVisibility: 'public' | 'private' | 'friends';
      showOnlineStatus: boolean;
      allowMessages: 'everyone' | 'friends' | 'none';
    };
    display: {
      postsPerPage: number;
      showImages: boolean;
      autoPlayVideos: boolean;
    };
  };

  // Actions
  updatePreferences: (preferences: Partial<PreferencesContextType['preferences']>) => void;
  resetPreferences: () => void;

  // Utilities
  getPreference: <K extends keyof PreferencesContextType['preferences']>(
    key: K
  ) => PreferencesContextType['preferences'][K];
}

export interface PreferencesProviderProps {
  children: React.ReactNode;
}

// ===== CONTEXT PROVIDER UNION =====

export type ContextProvider = 
  | React.ComponentType<AuthProviderProps>
  | React.ComponentType<ThemeProviderProps>
  | React.ComponentType<PostProviderProps>
  | React.ComponentType<CommentProviderProps>
  | React.ComponentType<MessageProviderProps>
  | React.ComponentType<NotificationProviderProps>
  | React.ComponentType<SearchProviderProps>
  | React.ComponentType<UserProviderProps>
  | React.ComponentType<ModalProviderProps>
  | React.ComponentType<ToastProviderProps>
  | React.ComponentType<LoadingProviderProps>
  | React.ComponentType<ErrorProviderProps>
  | React.ComponentType<PreferencesProviderProps>;
