// ===== ROUTING TYPES =====

import { User } from './index';

// ===== ROUTE CONFIGURATION =====

export interface RouteConfig {
  path: string;
  component: React.ComponentType<any>;
  exact?: boolean;
  protected?: boolean;
  title?: string;
  description?: string;
  roles?: string[];
  permissions?: string[];
  layout?: 'default' | 'auth' | 'minimal' | 'none';
  redirect?: string;
  children?: RouteConfig[];
}

// ===== ROUTE PARAMS =====

export interface RouteParams {
  [key: string]: string | undefined;
}

export interface QueryParams {
  [key: string]: string | string[] | undefined;
}

export interface LocationState {
  from?: string;
  data?: any;
  [key: string]: any;
}

// ===== NAVIGATION TYPES =====

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon?: React.ComponentType<any>;
  badge?: number;
  children?: NavigationItem[];
  roles?: string[];
  permissions?: string[];
  external?: boolean;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
  icon?: React.ComponentType<any>;
  current?: boolean;
}

// ===== ROUTER HOOKS =====

export interface UseRouterReturn {
  // Current route info
  pathname: string;
  search: string;
  hash: string;
  state: LocationState | null;
  params: RouteParams;
  query: QueryParams;

  // Navigation methods
  push: (path: string, state?: LocationState) => void;
  replace: (path: string, state?: LocationState) => void;
  go: (n: number) => void;
  goBack: () => void;
  goForward: () => void;

  // Utilities
  isActive: (path: string) => boolean;
  canGoBack: boolean;
  canGoForward: boolean;
}

export interface UseParamsReturn<T = RouteParams> {
  params: T;
}

export interface UseLocationReturn {
  pathname: string;
  search: string;
  hash: string;
  state: LocationState | null;
  key: string;
}

export interface UseHistoryReturn {
  length: number;
  action: 'POP' | 'PUSH' | 'REPLACE';
  location: UseLocationReturn;
  push: (path: string, state?: LocationState) => void;
  replace: (path: string, state?: LocationState) => void;
  go: (n: number) => void;
  goBack: () => void;
  goForward: () => void;
  block: (prompt: any) => () => void;
  listen: (listener: (location: UseLocationReturn, action: string) => void) => () => void;
}

// ===== ROUTE GUARDS =====

export interface RouteGuard {
  canActivate: (user: User | null, route: RouteConfig) => boolean | Promise<boolean>;
  redirectTo?: string;
  message?: string;
}

export interface AuthGuard extends RouteGuard {
  requireAuth: boolean;
  requireRoles?: string[];
  requirePermissions?: string[];
}

export interface GuestGuard extends RouteGuard {
  redirectIfAuthenticated: boolean;
}

// ===== ROUTE RESOLVERS =====

export interface RouteResolver<T = any> {
  resolve: (params: RouteParams, query: QueryParams) => Promise<T>;
  loading?: React.ComponentType;
  error?: React.ComponentType<{ error: Error }>;
}

// ===== ROUTE ANIMATIONS =====

export interface RouteAnimation {
  enter: string;
  exit: string;
  duration?: number;
  delay?: number;
}

export interface RouteTransition {
  from: string;
  to: string;
  animation: RouteAnimation;
}

// ===== ROUTE METADATA =====

export interface RouteMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  robots?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

// ===== ROUTE EVENTS =====

export interface RouteEvent {
  type: 'navigate' | 'beforeNavigate' | 'afterNavigate' | 'error';
  from?: string;
  to?: string;
  params?: RouteParams;
  query?: QueryParams;
  state?: LocationState;
  error?: Error;
  timestamp: number;
}

export interface RouteEventListener {
  (event: RouteEvent): void;
}

// ===== ROUTE CACHE =====

export interface RouteCache {
  [path: string]: {
    component: React.ComponentType<any>;
    data?: any;
    timestamp: number;
    ttl: number;
  };
}

export interface CacheConfig {
  enabled: boolean;
  ttl: number;
  maxSize: number;
  exclude?: string[];
}

// ===== ROUTE PREFETCH =====

export interface PrefetchConfig {
  enabled: boolean;
  delay: number;
  priority: 'high' | 'medium' | 'low';
  routes: string[];
}

export interface PrefetchResult {
  success: boolean;
  error?: Error;
  duration: number;
}

// ===== ROUTE ANALYTICS =====

export interface RouteAnalytics {
  trackPageView: (path: string, title?: string) => void;
  trackEvent: (event: string, properties?: Record<string, any>) => void;
  setUser: (user: User | null) => void;
  setProperties: (properties: Record<string, any>) => void;
}

// ===== ROUTE ERROR BOUNDARY =====

export interface RouteErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>;
  onError?: (error: Error, errorInfo: any) => void;
}

export interface RouteErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

// ===== ROUTE LOADING =====

export interface RouteLoadingProps {
  message?: string;
  spinner?: boolean;
  progress?: number;
}

// ===== ROUTE NOT FOUND =====

export interface RouteNotFoundProps {
  path?: string;
  message?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

// ===== ROUTE REDIRECT =====

export interface RouteRedirectProps {
  to: string;
  replace?: boolean;
  state?: LocationState;
}

// ===== ROUTE OUTLET =====

export interface RouteOutletProps {
  context?: any;
}

// ===== ROUTE MATCH =====

export interface RouteMatch {
  path: string;
  url: string;
  params: RouteParams;
  isExact: boolean;
}

// ===== ROUTE MATCHER =====

export interface RouteMatcher {
  match: (pathname: string, route: RouteConfig) => RouteMatch | null;
  generatePath: (route: RouteConfig, params: RouteParams) => string;
}

// ===== ROUTE GENERATOR =====

export interface RouteGenerator {
  generate: (config: RouteConfig[]) => React.ReactElement;
  addRoute: (route: RouteConfig) => void;
  removeRoute: (path: string) => void;
  updateRoute: (path: string, updates: Partial<RouteConfig>) => void;
}

// ===== ROUTE VALIDATOR =====

export interface RouteValidator {
  validate: (route: RouteConfig) => ValidationResult;
  validateAll: (routes: RouteConfig[]) => ValidationResult[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

// ===== ROUTE UTILITIES =====

export interface RouteUtils {
  isExternal: (path: string) => boolean;
  isActive: (path: string, currentPath: string) => boolean;
  normalizePath: (path: string) => string;
  buildPath: (path: string, params: RouteParams) => string;
  parseQuery: (search: string) => QueryParams;
  buildQuery: (params: QueryParams) => string;
}

