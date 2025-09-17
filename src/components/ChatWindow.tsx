import React, { useState } from 'react';
import { Send, Smile, Paperclip, Phone, Video } from 'lucide-react';
import { Message, User, Chat } from '../types';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
  chat: Chat | null;
  users: User[];
  currentUserId: string;
  onSendMessage?: (content: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  chat,
  users,
  currentUserId,
  onSendMessage
}) => {
  const [newMessage, setNewMessage] = useState('');

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Send className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to WhatsApp</h3>
          <p className="text-gray-600">Select a conversation to start chatting</p>
        </div>
      </div>
    );
  };

  const otherUserId = chat.participants.find(id => id !== currentUserId);
  const otherUser = users.find(user => user.id === otherUserId);
  const getUserById = (id: string) => users.find(user => user.id === id);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      if (onSendMessage) {
        onSendMessage(newMessage.trim());
      }
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-green-50 to-white">
      {/* Chat Header */}
      <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
            {otherUser?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{otherUser?.name}</h3>
            <p className="text-sm text-gray-500">
              {otherUser?.isOnline ? 'Online' : 'Last seen recently'}
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-green-600 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-green-600 transition-colors">
              <Video className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f0f9ff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}>
        {chat.messages.map((message) => {
          const sender = getUserById(message.senderId);
          const isOwn = message.senderId === currentUserId;
          
          if (!sender) return null;
          
          return (
            <MessageBubble
              key={message.id}
              message={message}
              sender={sender}
              isOwn={isOwn}
            />
          );
        })}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <button className="p-2 text-gray-500 hover:text-green-600 transition-colors">
            <Paperclip className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-green-600 transition-colors">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          
          <button
            onClick={handleSendMessage}
            className="p-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all duration-200 disabled:opacity-50 shadow-lg"
            disabled={!newMessage.trim()}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};