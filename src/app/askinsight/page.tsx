'use client';

import { useState } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatChart from './components/ChatChart';
import MessageInput from './components/MessageInput';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  senderName: string;
  content: string;
  timestamp: Date;
  chartData?: {
    title: string;
    data: Array<{ month: string; Product: number; Subscriptions: number }>;
  };
}

export default function AskInsightPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'user',
      senderName: 'David More',
      content: 'Can you show me the sales for this month?',
      timestamp: new Date(),
    },
    {
      id: '2',
      sender: 'bot',
      senderName: 'InsightBot',
      content: 'Sure here is a chart showing the sales for this month.',
      timestamp: new Date(),
      chartData: {
        title: 'Total sales',
        data: [
          { month: 'Jan', Product: 80000, Subscriptions: 40000 },
          { month: 'Feb', Product: 90000, Subscriptions: 52000 },
          { month: 'Mar', Product: 70000, Subscriptions: 35000 },
          { month: 'Apr', Product: 110000, Subscriptions: 45000 },
          { month: 'May', Product: 95000, Subscriptions: 52000 },
          { month: 'Jun', Product: 75000, Subscriptions: 38000 },
        ],
      },
    },
    {
      id: '3',
      sender: 'user',
      senderName: 'David More',
      content: 'How many customers were there?',
      timestamp: new Date(),
    },
    {
      id: '4',
      sender: 'bot',
      senderName: 'InsightBot',
      content: 'To be exact, there was a number of 356 Top customers.',
      timestamp: new Date(),
    },
  ]);

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      senderName: 'David More',
      content,
      timestamp: new Date(),
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="p-8 pb-4">
        <h1 className="text-3xl font-semibold text-gray-900">Ask InsightBot</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto px-8 pb-4">
        <div className="space-y-6 p-1 mx-auto">
          {messages.map((message) => (
            <div key={message.id}>
              <ChatMessage
                sender={message.sender}
                senderName={message.senderName}
                content={message.content}
              />
              {message.chartData && (
                <div className="mt-4">
                  <ChatChart
                    title={message.chartData.title}
                    data={message.chartData.data}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 pb-8 pt-4 border-t border-gray-200 bg-white">
        <MessageInput onSend={handleSendMessage} />
        <p className="text-xs text-gray-500 mt-2">Data last synced 2 mins ago</p>
      </div>
    </div>
  );
}

