import React from 'react';
import { MessageCircle } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'inbox', icon: MessageCircle, label: 'Inbox' },
  ];

  return (
    <div className="w-16 lg:w-20 bg-gradient-to-b from-green-600 to-green-700 border-r border-green-800 flex flex-col items-center py-4 space-y-6">
      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
        <MessageCircle className="w-6 h-6 text-green-600" />
      </div>
      
      <nav className="flex flex-col space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200
                ${isActive 
                  ? 'bg-white text-green-600 shadow-lg' 
                  : 'text-green-100 hover:bg-green-500 hover:text-white'
                }
              `}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </nav>
    </div>
  );
};