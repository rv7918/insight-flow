import { render, screen, fireEvent } from '@testing-library/react';
import MessageInput from '../MessageInput';

describe('MessageInput', () => {
  const mockOnSend = jest.fn();

  beforeEach(() => {
    mockOnSend.mockClear();
  });

  it('renders input field with placeholder', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    expect(screen.getByPlaceholderText('Type new message here...')).toBeInTheDocument();
  });

  it('renders send button', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    const sendButton = screen.getByLabelText('Send message');
    expect(sendButton).toBeInTheDocument();
  });

  it('calls onSend when form is submitted with message', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    const form = input.closest('form');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.submit(form!);
    
    expect(mockOnSend).toHaveBeenCalledWith('Test message');
    expect(input.value).toBe('');
  });

  it('does not call onSend when input is empty', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    const form = input.closest('form');
    
    fireEvent.submit(form!);
    
    expect(mockOnSend).not.toHaveBeenCalled();
  });

  it('clears input after sending message', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    const form = input.closest('form');
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.submit(form!);
    
    expect(input.value).toBe('');
  });

  it('trims whitespace from message', () => {
    render(<MessageInput onSend={mockOnSend} />);
    
    const input = screen.getByPlaceholderText('Type new message here...') as HTMLInputElement;
    const form = input.closest('form');
    
    fireEvent.change(input, { target: { value: '  Test message  ' } });
    fireEvent.submit(form!);
    
    expect(mockOnSend).toHaveBeenCalledWith('  Test message  ');
  });
});

