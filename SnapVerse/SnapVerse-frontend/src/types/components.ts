// ===== COMPONENT PROPS TYPES =====

import { 
  User, 
  Post, 
  Comment, 
  Message, 
  Chat, 
  Notification,
  BaseComponentProps,
  ButtonProps,
  InputProps,
  ModalProps
} from './index';

// ===== LAYOUT COMPONENTS =====

export interface LayoutProps extends BaseComponentProps {
  showSidebar?: boolean;
  showHeader?: boolean;
  showFooter?: boolean;
}

export interface SidebarProps extends BaseComponentProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
  activeItem?: string;
}

export interface HeaderProps extends BaseComponentProps {
  title?: string;
  showBackButton?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  onBackClick?: () => void;
  onSearchClick?: () => void;
}

// ===== AUTH COMPONENTS =====

export interface LoginFormProps extends BaseComponentProps {
  onSubmit: (data: { email: string; password: string }) => void;
  isLoading?: boolean;
  error?: string;
}

export interface SignupFormProps extends BaseComponentProps {
  onSubmit: (data: { 
    username: string; 
    email: string; 
    password: string; 
    confirmPassword: string; 
  }) => void;
  isLoading?: boolean;
  error?: string;
}

export interface AuthModalProps extends ModalProps {
  mode: 'login' | 'signup';
  onModeChange: (mode: 'login' | 'signup') => void;
}

// ===== POST COMPONENTS =====

export interface PostCardProps extends BaseComponentProps {
  post: Post;
  showActions?: boolean;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onDelete?: (postId: string) => void;
  onEdit?: (postId: string) => void;
}

export interface PostFormProps extends BaseComponentProps {
  onSubmit: (data: { content: string; images?: File[] }) => void;
  onCancel?: () => void;
  initialData?: { content?: string; images?: string[] };
  isLoading?: boolean;
}

export interface PostGridProps extends BaseComponentProps {
  posts: Post[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export interface PostImageProps extends BaseComponentProps {
  src: string;
  alt: string;
  onClick?: () => void;
  showOverlay?: boolean;
}

// ===== USER COMPONENTS =====

export interface UserCardProps extends BaseComponentProps {
  user: User;
  showFollowButton?: boolean;
  isFollowing?: boolean;
  onFollow?: (userId: string) => void;
  onUnfollow?: (userId: string) => void;
  onClick?: (userId: string) => void;
}

export interface UserProfileProps extends BaseComponentProps {
  user: User;
  isOwnProfile?: boolean;
  onEdit?: () => void;
  onFollow?: (userId: string) => void;
  onUnfollow?: (userId: string) => void;
}

export interface UserListProps extends BaseComponentProps {
  users: User[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  emptyMessage?: string;
}

export interface AvatarProps extends BaseComponentProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fallback?: string;
  onClick?: () => void;
}

// ===== COMMENT COMPONENTS =====

export interface CommentCardProps extends BaseComponentProps {
  comment: Comment;
  showActions?: boolean;
  onLike?: (commentId: string) => void;
  onReply?: (commentId: string) => void;
  onDelete?: (commentId: string) => void;
  onEdit?: (commentId: string) => void;
}

export interface CommentFormProps extends BaseComponentProps {
  onSubmit: (content: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  isLoading?: boolean;
  initialValue?: string;
}

export interface CommentListProps extends BaseComponentProps {
  comments: Comment[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  showForm?: boolean;
  onCommentSubmit?: (content: string) => void;
}

// ===== MESSAGE COMPONENTS =====

export interface ChatListProps extends BaseComponentProps {
  chats: Chat[];
  activeChatId?: string;
  onChatSelect?: (chatId: string) => void;
  loading?: boolean;
}

export interface ChatItemProps extends BaseComponentProps {
  chat: Chat;
  isActive?: boolean;
  onClick?: () => void;
}

export interface MessageBubbleProps extends BaseComponentProps {
  message: Message;
  isOwn?: boolean;
  showAvatar?: boolean;
  showTime?: boolean;
}

export interface MessageInputProps extends BaseComponentProps {
  onSend: (content: string) => void;
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export interface ChatHeaderProps extends BaseComponentProps {
  chat: Chat;
  onBack?: () => void;
  onInfo?: () => void;
  onCall?: () => void;
}

// ===== NOTIFICATION COMPONENTS =====

export interface NotificationItemProps extends BaseComponentProps {
  notification: Notification;
  onRead?: (notificationId: string) => void;
  onDelete?: (notificationId: string) => void;
  onClick?: (notification: Notification) => void;
}

export interface NotificationListProps extends BaseComponentProps {
  notifications: Notification[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
  onMarkAllRead?: () => void;
}

// ===== FORM COMPONENTS =====

export interface FormFieldProps extends BaseComponentProps {
  label?: string;
  error?: string;
  required?: boolean;
  helpText?: string;
}

export interface TextInputProps extends InputProps, FormFieldProps {
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
}

export interface FileInputProps extends BaseComponentProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onFileSelect?: (files: File[]) => void;
  error?: string;
  disabled?: boolean;
}

export interface SelectProps extends BaseComponentProps {
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

// ===== MODAL COMPONENTS =====

export interface ConfirmModalProps extends ModalProps {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  variant?: 'danger' | 'warning' | 'info';
}

export interface ImageModalProps extends ModalProps {
  images: string[];
  currentIndex?: number;
  onNext?: () => void;
  onPrev?: () => void;
}

// ===== LOADING COMPONENTS =====

export interface LoadingSpinnerProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
}

export interface LoadingSkeletonProps extends BaseComponentProps {
  variant?: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave';
}

// ===== SEARCH COMPONENTS =====

export interface SearchInputProps extends BaseComponentProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onClear?: () => void;
  loading?: boolean;
  suggestions?: string[];
  onSuggestionSelect?: (suggestion: string) => void;
}

export interface SearchResultsProps extends BaseComponentProps {
  results: {
    users: User[];
    posts: Post[];
  };
  loading?: boolean;
  onUserClick?: (user: User) => void;
  onPostClick?: (post: Post) => void;
}

// ===== NAVIGATION COMPONENTS =====

export interface NavItemProps extends BaseComponentProps {
  icon?: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
  badge?: number;
}

export interface BreadcrumbProps extends BaseComponentProps {
  items: { label: string; href?: string }[];
  separator?: React.ReactNode;
}

// ===== UTILITY COMPONENTS =====

export interface TooltipProps extends BaseComponentProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click';
}

export interface BadgeProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export interface DividerProps extends BaseComponentProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
}

// ===== LAYOUT HOOKS =====

export interface UseLayoutReturn {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  openSidebar: () => void;
}

export interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}
