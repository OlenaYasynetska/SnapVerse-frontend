import { User } from './user';

export interface Chat {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  sender: {
    id: string;
    username: string;
    avatar?: string;
  };
  content: string;
  type: 'text' | 'image' | 'file';
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageData {
  chatId: string;
  content: string;
  type?: 'text' | 'image' | 'file';
}

export interface CreateChatData {
  participantId: string;
  message?: string;
}
