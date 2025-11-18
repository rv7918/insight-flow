import { render, screen } from '@testing-library/react';
import ChatMessage from '../ChatMessage';

describe('ChatMessage', () => {
  it('renders user message on the right', () => {
    const { container } = render(
      <ChatMessage
        sender="user"
        senderName="John Doe"
        content="Hello, this is a test message"
      />
    );
    
    const messageContainer = container.querySelector('.justify-end');
    expect(messageContainer).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders bot message on the left', () => {
    const { container } = render(
      <ChatMessage
        sender="bot"
        senderName="InsightBot"
        content="This is a bot response"
      />
    );
    
    const messageContainer = container.querySelector('.justify-start');
    expect(messageContainer).toBeInTheDocument();
    expect(screen.getByText('InsightBot')).toBeInTheDocument();
  });

  it('applies correct styling for user messages', () => {
    render(
      <ChatMessage
        sender="user"
        senderName="User"
        content="User message"
      />
    );
    
    const bubble = screen.getByText('User message').closest('.bg-gray-200');
    expect(bubble).toBeInTheDocument();
  });

  it('applies correct styling for bot messages', () => {
    render(
      <ChatMessage
        sender="bot"
        senderName="Bot"
        content="Bot message"
      />
    );
    
    const bubble = screen.getByText('Bot message').closest('.bg-white');
    expect(bubble).toBeInTheDocument();
  });
});

