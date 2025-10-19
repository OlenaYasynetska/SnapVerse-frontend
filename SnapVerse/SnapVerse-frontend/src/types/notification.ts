export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'post';
  fromUser: {
    id: string;
    username: string;
    avatar?: string;
  };
  postId?: string;
  commentId?: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationSettings {
  likes: boolean;
  comments: boolean;
  follows: boolean;
  mentions: boolean;
  posts: boolean;
}

