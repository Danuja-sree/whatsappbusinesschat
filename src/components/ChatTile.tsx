import React from 'react';
import { User, Message } from '../types';

interface ChatTileProps {
  user: User;
  lastMessage: Message;
  unreadCount: number;
  isSelected: boolean;
  onClick: () => void;
}

export const ChatTile: React.FC<ChatTileProps> = ({
  user,
  lastMessage,
  unreadCount,
  isSelected,
  onClick
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes}m`;
    } else if (hours < 24) {
      return `${hours}h`;
    } else {
      return `${days}d`;
    }
  };

  const truncateMessage = (text: string, maxLength: number = 50) => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  return (
    <div
      onClick={onClick}
      className={`
        p-4 cursor-pointer transition-all duration-200 border-b border-gray-100 hover:bg-gray-50
        ${isSelected ? 'bg-green-50 border-r-4 border-r-green-500' : ''}
      `}
    >
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">
          {user.name.charAt(0).toUpperCase()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate">{user.name}</h3>
            <span className="text-xs text-gray-500 flex-shrink-0">
              {formatTime(lastMessage.timestamp)}
            </span>
          </div>
          
          <div className="flex items-center justify-between mt-1">
            <p className="text-sm text-gray-600 truncate">
              {truncateMessage(lastMessage.content)}
            </p>
            {unreadCount > 0 && (
              <div className="ml-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                {unreadCount}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};