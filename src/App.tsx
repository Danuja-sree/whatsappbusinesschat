import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatList } from './components/ChatList';
import { ChatWindow } from './components/ChatWindow';
import { CustomerInfo } from './components/CustomerInfo';
import { users, chats as initialChats, customerInfo } from './data/mockData';
import { Message } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(
    initialChats[0]?.id || null
  );
  const [showCustomerInfo, setShowCustomerInfo] = useState(true);
  const [chats, setChats] = useState(initialChats);
  const [conversationEnded, setConversationEnded] = useState(false);

  const currentUserId = '1'; // Assuming current user is Priya
  const selectedChat = selectedChatId
    ? chats.find(chat => chat.id === selectedChatId) || null
    : null;
  const otherUserId = selectedChat?.participants.find(id => id !== currentUserId);
  const otherUser = otherUserId
    ? users.find(user => user.id === otherUserId) || null
    : null;
  const customerData = otherUserId ? customerInfo[otherUserId] || null : null;

  const handleSendMessage = useCallback(
    (content: string) => {
      if (!selectedChatId) return;

      const lower = content.toLowerCase();

      // detect bye
      const isByeMessage =
        lower.includes('bye') ||
        lower.includes('goodbye') ||
        lower.includes('see you') ||
        lower.includes('talk later');

      // detect who attend meeting
      const isMeetingQuestion =
        lower.includes('who') && lower.includes('attend') && lower.includes('meeting');

      // detect tomorrow's meeting
      const isTomorrowMeeting =
        lower.includes('tomorrow') && lower.includes('meeting');

      // push my message
      const newMessage: Message = {
        id: Date.now().toString(),
        senderId: currentUserId,
        receiverId: otherUserId || '2',
        content,
        timestamp: new Date(),
        isRead: false,
        type: 'text'
      };

      setChats(prevChats =>
        prevChats.map(chat =>
          chat.id === selectedChatId
            ? {
                ...chat,
                messages: [...chat.messages, newMessage],
                lastMessage: newMessage,
                unreadCount: 0
              }
            : chat
        )
      );
      if (currentUserId === '1' && !conversationEnded) {
        setTimeout(() => {
          let replyText = '';

          if (isByeMessage) {
            replyText = 'Bye Priya! Have a great rest of your day 👋';
            setConversationEnded(true);
          } else if (isTomorrowMeeting) {
            replyText =
              "Tomorrow’s meeting attendees: Sarah, Mike, John and the Product Team.";
          } else if (isMeetingQuestion) {
            replyText = "Today’s meeting attendees: Mike, Sarah, Priya and John.";
          } else {
            const replies = [
              "That's a great point! I hadn't considered that approach.",
              'Absolutely agree! Let\'s implement that solution.',
              'Good thinking! That will definitely improve our workflow.'
            ];
            replyText = replies[Math.floor(Math.random() * replies.length)];
          }

          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: '2',
            receiverId: '1',
            content: replyText,
            timestamp: new Date(),
            isRead: false,
            type: 'text'
          };

          setChats(prevChats =>
            prevChats.map(chat =>
              chat.id === selectedChatId
                ? {
                    ...chat,
                    messages: [...chat.messages, replyMessage],
                    lastMessage: replyMessage,
                    unreadCount: chat.unreadCount + 1
                  }
                : chat
            )
          );
        }, 1500); // 1.5 sec delay
      }
    },
    [selectedChatId, currentUserId, otherUserId, conversationEnded]
  );

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'inbox' && (
          <>
            <div
              className={`${
                selectedChatId ? 'hidden lg:flex' : 'flex'
              } w-full lg:w-80`}
            >
              <ChatList
                users={users}
                chats={chats}
                selectedChatId={selectedChatId}
                onChatSelect={setSelectedChatId}
              />
            </div>

            <div
              className={`${
                selectedChatId ? 'flex' : 'hidden lg:flex'
              } flex-1`}
            >
              <ChatWindow
                chat={selectedChat}
                users={users}
                currentUserId={currentUserId}
                onSendMessage={handleSendMessage}
              />
            </div>

            <div className="hidden xl:block">
              <CustomerInfo
                user={otherUser}
                customerInfo={customerData}
                isVisible={showCustomerInfo && !!selectedChatId}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
