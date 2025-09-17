import React from 'react';
import { User, Chat } from '../types';
import { ChatTile } from './ChatTile';

interface ChatListProps {
  users: User[];
  chats: Chat[];
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
}

export const ChatList: React.FC<ChatListProps> = ({
  users,
  chats,
  selectedChatId,
  onChatSelect
}) => {
  const getUserById = (id: string) => users.find(user => user.id === id);

  return (
    <div className="w-full lg:w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Chats</h2>
        <p className="text-sm text-gray-500 mt-1">{chats.length} conversation{chats.length !== 1 ? 's' : ''}</p>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => {
          const otherUserId = chat.participants.find(id => id !== '1'); // Assuming '1' is current user
          const otherUser = getUserById(otherUserId!);
          
          if (!otherUser) return null;
          
          return (
            <ChatTile
              key={chat.id}
              user={otherUser}
              lastMessage={chat.lastMessage}
              unreadCount={chat.unreadCount}
              isSelected={selectedChatId === chat.id}
              onClick={() => onChatSelect(chat.id)}
            />
          );
        })}
      </div>
    </div>
  );
};