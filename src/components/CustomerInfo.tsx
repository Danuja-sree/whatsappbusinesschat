import React from 'react';
import { Phone } from 'lucide-react';
import { User, CustomerInfo as CustomerInfoType } from '../types';

interface CustomerInfoProps {
  user: User | null;
  customerInfo: CustomerInfoType | null;
  isVisible: boolean;
}

export const CustomerInfo: React.FC<CustomerInfoProps> = ({
  user,
  isVisible
}) => {
  if (!user || !isVisible) return null;

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-6">
        {/* User Profile */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-2xl mx-auto mb-3 shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mt-2">
            <Phone className="w-4 h-4" />
            <span>9978777645</span>
          </div>
        </div>
      </div>
    </div>
  );
};