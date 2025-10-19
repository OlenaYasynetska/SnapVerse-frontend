// ===== API SERVICE TYPES =====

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
  SearchResult,
  PaginatedResponse,
  ApiResponse,
  AuthResponse
} from './index';

// ===== AUTH API =====

export interface AuthApi {
  login: (data: LoginData) => Promise<AuthResponse>;
  register: (data: RegisterData) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<AuthResponse>;
  forgotPassword: (email: string) => Promise<ApiResponse>;
  resetPassword: (token: string, password: string) => Promise<ApiResponse>;
}

// ===== USER API =====

export interface UserApi {
  getProfile: (userId?: string) => Promise<ApiResponse<User>>;
  updateProfile: (data: Partial<User>) => Promise<ApiResponse<User>>;
  uploadAvatar: (file: File) => Promise<ApiResponse<{ avatar: string }>>;
  followUser: (userId: string) => Promise<ApiResponse>;
  unfollowUser: (userId: string) => Promise<ApiResponse>;
  getFollowers: (userId: string, page?: number) => Promise<PaginatedResponse<User>>;
  getFollowing: (userId: string, page?: number) => Promise<PaginatedResponse<User>>;
  searchUsers: (query: string, page?: number) => Promise<PaginatedResponse<User>>;
}

// ===== POST API =====

export interface PostApi {
  getPosts: (page?: number, limit?: number) => Promise<PaginatedResponse<Post>>;
  getPost: (postId: string) => Promise<ApiResponse<Post>>;
  createPost: (data: CreatePostData) => Promise<ApiResponse<Post>>;
  updatePost: (postId: string, data: Partial<CreatePostData>) => Promise<ApiResponse<Post>>;
  deletePost: (postId: string) => Promise<ApiResponse>;
  likePost: (postId: string) => Promise<ApiResponse>;
  unlikePost: (postId: string) => Promise<ApiResponse>;
  getUserPosts: (userId: string, page?: number) => Promise<PaginatedResponse<Post>>;
  getFeed: (page?: number) => Promise<PaginatedResponse<Post>>;
}

// ===== COMMENT API =====

export interface CommentApi {
  getComments: (postId: string, page?: number) => Promise<PaginatedResponse<Comment>>;
  createComment: (data: CreateCommentData) => Promise<ApiResponse<Comment>>;
  updateComment: (commentId: string, content: string) => Promise<ApiResponse<Comment>>;
  deleteComment: (commentId: string) => Promise<ApiResponse>;
  likeComment: (commentId: string) => Promise<ApiResponse>;
  unlikeComment: (commentId: string) => Promise<ApiResponse>;
}

// ===== MESSAGE API =====

export interface MessageApi {
  getChats: () => Promise<ApiResponse<Chat[]>>;
  getChat: (chatId: string) => Promise<ApiResponse<Chat>>;
  getMessages: (chatId: string, page?: number) => Promise<PaginatedResponse<Message>>;
  sendMessage: (data: SendMessageData) => Promise<ApiResponse<Message>>;
  markAsRead: (messageId: string) => Promise<ApiResponse>;
  markChatAsRead: (chatId: string) => Promise<ApiResponse>;
  createChat: (userId: string) => Promise<ApiResponse<Chat>>;
  deleteChat: (chatId: string) => Promise<ApiResponse>;
}

// ===== NOTIFICATION API =====

export interface NotificationApi {
  getNotifications: (page?: number) => Promise<PaginatedResponse<Notification>>;
  markAsRead: (notificationId: string) => Promise<ApiResponse>;
  markAllAsRead: () => Promise<ApiResponse>;
  getUnreadCount: () => Promise<ApiResponse<{ count: number }>>;
  deleteNotification: (notificationId: string) => Promise<ApiResponse>;
}

// ===== SEARCH API =====

export interface SearchApi {
  search: (params: SearchParams) => Promise<ApiResponse<SearchResult>>;
  getTrending: () => Promise<ApiResponse<Post[]>>;
  getSuggestions: (query: string) => Promise<ApiResponse<string[]>>;
}

// ===== FILE UPLOAD API =====

export interface FileUploadApi {
  uploadImage: (file: File) => Promise<ApiResponse<{ url: string }>>;
  uploadMultipleImages: (files: File[]) => Promise<ApiResponse<{ urls: string[] }>>;
  deleteImage: (url: string) => Promise<ApiResponse>;
}

// ===== MAIN API INTERFACE =====

export interface ApiService {
  auth: AuthApi;
  user: UserApi;
  post: PostApi;
  comment: CommentApi;
  message: MessageApi;
  notification: NotificationApi;
  search: SearchApi;
  fileUpload: FileUploadApi;
}

// ===== API ERROR TYPES =====

export interface ApiError {
  status: number;
  message: string;
  code?: string;
  details?: any;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ApiErrorResponse {
  status: 'error';
  message: string;
  errors?: ValidationError[];
  code?: string;
}

// ===== REQUEST CONFIG TYPES =====

export interface RequestInterceptor {
  onRequest?: (config: any) => any;
  onRequestError?: (error: any) => any;
}

export interface ResponseInterceptor {
  onResponse?: (response: any) => any;
  onResponseError?: (error: any) => any;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  headers: Record<string, string>;
  interceptors?: {
    request?: RequestInterceptor;
    response?: ResponseInterceptor;
  };
}

// ===== PAGINATION TYPES =====

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

// ===== FILTER TYPES =====

export interface PostFilters {
  author?: string;
  dateFrom?: string;
  dateTo?: string;
  tags?: string[];
}

export interface UserFilters {
  verified?: boolean;
  active?: boolean;
  role?: string;
}

// ===== SORT TYPES =====

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

export interface SortableFields {
  posts: 'createdAt' | 'likes' | 'comments';
  users: 'createdAt' | 'followers' | 'posts';
  comments: 'createdAt' | 'likes';
}
