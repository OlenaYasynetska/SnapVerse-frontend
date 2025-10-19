// ===== HOOK TYPES =====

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
  PaginatedResponse,
  LoadingState
} from './index';

// ===== AUTH HOOKS =====

export interface UseAuthReturn {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  refreshToken: () => Promise<void>;
}

export interface UseLoginReturn {
  login: (data: LoginData) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

export interface UseRegisterReturn {
  register: (data: RegisterData) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

// ===== POST HOOKS =====

export interface UsePostsReturn {
  posts: Post[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadPosts: () => Promise<void>;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  createPost: (data: CreatePostData) => Promise<void>;
  updatePost: (postId: string, data: Partial<CreatePostData>) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  unlikePost: (postId: string) => Promise<void>;
}

export interface UsePostReturn {
  post: Post | null;
  loading: boolean;
  error: string | null;
  loadPost: (postId: string) => Promise<void>;
  updatePost: (data: Partial<CreatePostData>) => Promise<void>;
  deletePost: () => Promise<void>;
  likePost: () => Promise<void>;
  unlikePost: () => Promise<void>;
}

export interface UseUserPostsReturn {
  posts: Post[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadPosts: (userId: string) => Promise<void>;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

// ===== COMMENT HOOKS =====

export interface UseCommentsReturn {
  comments: Comment[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadComments: (postId: string) => Promise<void>;
  loadMore: () => Promise<void>;
  createComment: (data: CreateCommentData) => Promise<void>;
  updateComment: (commentId: string, content: string) => Promise<void>;
  deleteComment: (commentId: string) => Promise<void>;
  likeComment: (commentId: string) => Promise<void>;
  unlikeComment: (commentId: string) => Promise<void>;
}

// ===== MESSAGE HOOKS =====

export interface UseChatsReturn {
  chats: Chat[];
  loading: boolean;
  error: string | null;
  loadChats: () => Promise<void>;
  createChat: (userId: string) => Promise<Chat>;
  deleteChat: (chatId: string) => Promise<void>;
  markChatAsRead: (chatId: string) => Promise<void>;
}

export interface UseChatReturn {
  chat: Chat | null;
  messages: Message[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadChat: (chatId: string) => Promise<void>;
  loadMessages: () => Promise<void>;
  loadMoreMessages: () => Promise<void>;
  sendMessage: (data: SendMessageData) => Promise<void>;
  markAsRead: (messageId: string) => Promise<void>;
}

export interface UseMessagesReturn {
  messages: Message[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMessages: (chatId: string) => Promise<void>;
  loadMore: () => Promise<void>;
  sendMessage: (data: SendMessageData) => Promise<void>;
  markAsRead: (messageId: string) => Promise<void>;
}

// ===== USER HOOKS =====

export interface UseUserReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  loadUser: (userId: string) => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
  uploadAvatar: (file: File) => Promise<void>;
}

export interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadUsers: (params?: any) => Promise<void>;
  loadMore: () => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
}

export interface UseFollowReturn {
  isFollowing: boolean;
  loading: boolean;
  error: string | null;
  follow: (userId: string) => Promise<void>;
  unfollow: (userId: string) => Promise<void>;
  checkFollowStatus: (userId: string) => Promise<void>;
}

// ===== NOTIFICATION HOOKS =====

export interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadNotifications: () => Promise<void>;
  loadMore: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
}

// ===== SEARCH HOOKS =====

export interface UseSearchReturn {
  results: {
    users: User[];
    posts: Post[];
  };
  loading: boolean;
  error: string | null;
  search: (params: SearchParams) => Promise<void>;
  clearResults: () => void;
}

// ===== FORM HOOKS =====

export interface UseFormReturn<T> {
  data: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
  isValid: boolean;
  setData: (data: Partial<T>) => void;
  setError: (field: string, error: string) => void;
  clearError: (field: string) => void;
  clearErrors: () => void;
  validate: () => boolean;
  submit: (onSubmit: (data: T) => Promise<void>) => Promise<void>;
  reset: () => void;
}

export interface UseInputReturn {
  value: string;
  error: string | null;
  setValue: (value: string) => void;
  setError: (error: string) => void;
  clearError: () => void;
  validate: () => boolean;
  reset: () => void;
}

// ===== FILE UPLOAD HOOKS =====

export interface UseFileUploadReturn {
  files: File[];
  previews: string[];
  uploading: boolean;
  progress: number;
  error: string | null;
  addFiles: (files: File[]) => void;
  removeFile: (index: number) => void;
  upload: () => Promise<string[]>;
  clear: () => void;
}

export interface UseImageUploadReturn {
  images: File[];
  previews: string[];
  uploading: boolean;
  progress: number;
  error: string | null;
  addImages: (files: File[]) => void;
  removeImage: (index: number) => void;
  upload: () => Promise<string[]>;
  clear: () => void;
}

// ===== PAGINATION HOOKS =====

export interface UsePaginationReturn<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
  loadData: () => Promise<void>;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  reset: () => void;
}

// ===== INFINITE SCROLL HOOKS =====

export interface UseInfiniteScrollReturn {
  isFetching: boolean;
  hasMore: boolean;
  loadMore: () => void;
  reset: () => void;
}

// ===== DEBOUNCE HOOKS =====

export interface UseDebounceReturn<T> {
  debouncedValue: T;
  isDebouncing: boolean;
}

// ===== LOCAL STORAGE HOOKS =====

export interface UseLocalStorageReturn<T> {
  value: T;
  setValue: (value: T) => void;
  removeValue: () => void;
}

// ===== SESSION STORAGE HOOKS =====

export interface UseSessionStorageReturn<T> {
  value: T;
  setValue: (value: T) => void;
  removeValue: () => void;
}

// ===== MEDIA QUERY HOOKS =====

export interface UseMediaQueryReturn {
  matches: boolean;
  media: string;
}

// ===== INTERSECTION OBSERVER HOOKS =====

export interface UseIntersectionObserverReturn {
  ref: React.RefObject<HTMLElement>;
  isIntersecting: boolean;
  entry: IntersectionObserverEntry | null;
}

// ===== CLIPBOARD HOOKS =====

export interface UseClipboardReturn {
  value: string;
  copy: (text: string) => Promise<void>;
  copied: boolean;
  error: string | null;
}

// ===== ONLINE STATUS HOOKS =====

export interface UseOnlineStatusReturn {
  isOnline: boolean;
  isOffline: boolean;
}

// ===== GEOLOCATION HOOKS =====

export interface UseGeolocationReturn {
  position: GeolocationPosition | null;
  error: GeolocationPositionError | null;
  loading: boolean;
  getCurrentPosition: () => void;
}

// ===== THEME HOOKS =====

export interface UseThemeReturn {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

// ===== MODAL HOOKS =====

export interface UseModalHookReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

// ===== TOGGLE HOOKS =====

export interface UseToggleReturn {
  isOn: boolean;
  toggle: () => void;
  turnOn: () => void;
  turnOff: () => void;
}

// ===== COUNTER HOOKS =====

export interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (count: number) => void;
}

// ===== PREVIOUS VALUE HOOKS =====

export interface UsePreviousReturn<T> {
  previousValue: T | undefined;
}

// ===== TIMEOUT HOOKS =====

export interface UseTimeoutReturn {
  clear: () => void;
  reset: () => void;
}

// ===== INTERVAL HOOKS =====

export interface UseIntervalReturn {
  clear: () => void;
  reset: () => void;
}
