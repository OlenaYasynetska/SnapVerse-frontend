export interface Post {
  id: string;
  author: {
    id: string;
    username: string;
    email: string;
    avatar?: string;
    isVerified?: boolean;
  };
  content: string;
  images?: string[];
  location?: string;
  likes: any[];
  comments: any[];
  isBookmarked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  user: {
    id: string;
    username: string;
    avatar?: string;
  };
  content: string;
  likesCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostData {
  content: string;
  images?: string[];
  location?: string;
}

export interface EditPostData {
  caption?: string;
  location?: string;
}

export interface PostInteraction {
  postId: string;
  type: 'like' | 'unlike' | 'bookmark' | 'unbookmark';
}

