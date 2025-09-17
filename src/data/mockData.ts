import { User, Message, Chat, CustomerInfo } from '../types';

export const users: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phone: '+91 9978777645',
    avatar: '',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Mike Chen',
    phone: '+91 9978777645',
    avatar: '',
    isOnline: true,
    lastSeen: new Date(),
  }
];

// Business conversation about project collaboration
export const initialMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    receiverId: '1',
    content: 'Hi Sarah! Hope you had a good weekend. Ready for the client presentation today?',
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '2',
    content: 'Good morning Mike! Yes, I finished the final slides last night. How about the demo setup?',
    timestamp: new Date(Date.now() - 14 * 60 * 1000), // 14 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '3',
    senderId: '2',
    receiverId: '1',
    content: 'Perfect! The demo environment is ready. I tested all the features yesterday evening.',
    timestamp: new Date(Date.now() - 13 * 60 * 1000), // 13 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '4',
    senderId: '1',
    receiverId: '2',
    content: 'Excellent! Did you include the new analytics dashboard we built last week?',
    timestamp: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '5',
    senderId: '2',
    receiverId: '1',
    content: 'Absolutely! The client will love the real-time reporting features. It looks amazing!',
    timestamp: new Date(Date.now() - 11 * 60 * 1000), // 11 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '6',
    senderId: '1',
    receiverId: '2',
    content: 'Great teamwork! What time should we meet in the conference room?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '7',
    senderId: '2',
    receiverId: '1',
    content: 'The meeting is at 2 PM. I suggest we do a quick run-through at 1:30 PM?',
    timestamp: new Date(Date.now() - 9 * 60 * 1000), // 9 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '8',
    senderId: '1',
    receiverId: '2',
    content: 'Perfect timing! I\'ll bring the printed handouts and project timeline.',
    timestamp: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '9',
    senderId: '2',
    receiverId: '1',
    content: 'Sounds good! I\'ll set up the projector and have backup laptops ready just in case.',
    timestamp: new Date(Date.now() - 7 * 60 * 1000), // 7 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '10',
    senderId: '1',
    receiverId: '2',
    content: 'You always think ahead! This is why our projects run so smoothly 😊',
    timestamp: new Date(Date.now() - 6 * 60 * 1000), // 6 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '11',
    senderId: '2',
    receiverId: '1',
    content: 'Team effort! By the way, did you get a chance to review the budget proposal?',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '12',
    senderId: '1',
    receiverId: '2',
    content: 'Yes, I made some adjustments to the development timeline. Sent it to your email this morning.',
    timestamp: new Date(Date.now() - 4 * 60 * 1000), // 4 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '13',
    senderId: '2',
    receiverId: '1',
    content: 'Got it! The revised timeline looks much more realistic. Good call on extending the testing phase.',
    timestamp: new Date(Date.now() - 3 * 60 * 1000), // 3 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '14',
    senderId: '1',
    receiverId: '2',
    content: 'Quality is key! Better to deliver something solid than rush and face issues later.',
    timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    isRead: true,
    type: 'text'
  },
  {
    id: '15',
    senderId: '2',
    receiverId: '1',
    content: 'Exactly! I think we\'re well-prepared for today. This could be our biggest project yet! 🚀',
    timestamp: new Date(Date.now() - 1 * 60 * 1000), // 1 minute ago
    isRead: true,
    type: 'text'
  }
];

export const chats: Chat[] = [
  {
    id: '1',
    participants: ['1', '2'],
    messages: initialMessages,
    lastMessage: initialMessages[initialMessages.length - 1],
    unreadCount: 0
  }
];

export const customerInfo: Record<string, CustomerInfo> = {
  '2': {
    userId: '2',
    orderId: '',
    tags: [],
    notes: '',
    totalOrders: 0,
    customerSince: new Date()
  }
};