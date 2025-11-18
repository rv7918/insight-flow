'use client';

interface ChatMessageProps {
  sender: 'user' | 'bot';
  senderName: string;
  content: string;
}

export default function ChatMessage({ sender, senderName, content }: ChatMessageProps) {
  const isUser = sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
      <div className={`max-w-[75%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`rounded-lg px-4 py-3 ${
          isUser 
            ? 'bg-gray-200 text-gray-900' 
            : 'bg-white text-gray-900 shadow-sm'
        }`}>
          <p className="text-xs font-medium mb-1 text-gray-600">{senderName}</p>
          <p className="text-sm text-gray-900 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
}

