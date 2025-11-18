import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AskInsightPage from '../page';

// Mock child components
jest.mock('../components/ChatMessage', () => {
  return function MockChatMessage({ sender, senderName, content }: any) {
    return (
      <div data-testid={`chat-message-${sender}`}>
        <div>{senderName}</div>
        <div>{content}</div>
      </div>
    );
  };
});

jest.mock('../components/ChatChart', () => {
  return function MockChatChart({ title, data }: any) {
    return (
      <div data-testid="chat-chart">
        <div>{title}</div>
        <div>{data.length} data points</div>
      </div>
    );
  };
});

jest.mock('../components/MessageInput', () => {
  return function MockMessageInput({ onSend }: any) {
    return (
      <div data-testid="message-input">
        <input
          data-testid="message-input-field"
          placeholder="Type new message here..."
          onKeyDown={(e: any) => {
            if (e.key === 'Enter' && e.target.value) {
              onSend(e.target.value);
              e.target.value = '';
            }
          }}
        />
        <button
          data-testid="send-button"
          onClick={() => {
            const input = document.querySelector('[data-testid="message-input-field"]') as HTMLInputElement;
            if (input?.value) {
              onSend(input.value);
              input.value = '';
            }
          }}
        >
          Send
        </button>
      </div>
    );
  };
});

describe('AskInsightPage', () => {
  it('renders the page title', () => {
    render(<AskInsightPage />);
    expect(screen.getByText('Ask InsightBot')).toBeInTheDocument();
  });

  it('renders initial messages', () => {
    render(<AskInsightPage />);
    
    // David More appears multiple times (multiple messages)
    expect(screen.getAllByText('David More').length).toBeGreaterThan(0);
    // InsightBot also appears multiple times (multiple bot messages)
    expect(screen.getAllByText('InsightBot').length).toBeGreaterThan(0);
    expect(screen.getByText(/Can you show me the sales/i)).toBeInTheDocument();
    expect(screen.getByText(/How many customers/i)).toBeInTheDocument();
  });

  it('renders chat chart for bot message with chart data', () => {
    render(<AskInsightPage />);
    
    const charts = screen.getAllByTestId('chat-chart');
    expect(charts.length).toBeGreaterThan(0);
    expect(screen.getByText('Total sales')).toBeInTheDocument();
  });

  it('renders message input component', () => {
    render(<AskInsightPage />);
    
    expect(screen.getByTestId('message-input')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Type new message here...')).toBeInTheDocument();
  });

  it('adds new message when send is clicked', async () => {
    render(<AskInsightPage />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    const sendButton = screen.getByTestId('send-button');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.click(sendButton);
    
    await waitFor(() => {
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });
  });

  it('adds new message when Enter is pressed', async () => {
    render(<AskInsightPage />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: 'Enter test message' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    
    await waitFor(() => {
      expect(screen.getByText('Enter test message')).toBeInTheDocument();
    });
  });

  it('displays sync status', () => {
    render(<AskInsightPage />);
    
    expect(screen.getByText(/Data last synced/i)).toBeInTheDocument();
  });
});

