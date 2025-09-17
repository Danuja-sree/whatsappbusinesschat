import React from 'react';
import { MessageCircle } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="h-16 bg-gradient-to-r from-green-600 to-green-700 border-b border-green-800 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md">
            <MessageCircle className="w-5 h-5 text-green-600" />
          </div>
          <h1 className="text-xl font-semibold text-white">WhatsApp</h1>
        </div>
      </div>
    </div>
  );
};