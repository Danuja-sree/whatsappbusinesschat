export interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  type: 'text' | 'image' | 'file';
}

export interface Chat {
  id: string;
  participants: string[];
  messages: Message[];
  lastMessage: Message;
  unreadCount: number;
}

export interface CustomerInfo {
  userId: string;
  orderId?: string;
  tags: string[];
  notes: string;
  totalOrders: number;
  customerSince: Date;
}