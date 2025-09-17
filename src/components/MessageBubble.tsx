import React from 'react';
import { Message, User } from '../types';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  sender: User;
  isOwn: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  sender,
  isOwn
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex mb-4 ${isOwn ? 'justify-end' : 'justify-start'}`}>
      {!isOwn && (
        <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3 mt-1 flex-shrink-0">
          {sender.name.charAt(0).toUpperCase()}
        </div>
      )}
      
      <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${isOwn ? 'ml-12' : 'mr-12'}`}>
        <div
          className={`
            px-4 py-2 rounded-2xl shadow-md
            ${isOwn 
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' 
              : 'bg-white text-gray-900 border border-gray-200'
            }
          `}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        
        <div className={`flex items-center mt-1 space-x-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
          <span className="text-xs text-gray-500">
            {formatTime(message.timestamp)}
          </span>
          {isOwn && (
            <div className="ml-1">
              {message.isRead ? (
                <CheckCheck className="w-4 h-4 text-blue-500" />
              ) : (
                <Check className="w-4 h-4 text-gray-400" />
              )}
            </div>
          )}
        </div>
      </div>
      
      {isOwn && (
        <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold text-sm ml-3 mt-1 flex-shrink-0">
          P
        </div>
      )}
    </div>
  );
};