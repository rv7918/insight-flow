import { render, screen } from '@testing-library/react';
import ReportRecommendations from '../ReportRecommendations';

describe('ReportRecommendations', () => {
  it('renders the recommendations title', () => {
    render(<ReportRecommendations />);
    expect(screen.getByText('InsightFlow Recommendations')).toBeInTheDocument();
  });

  it('renders recommendation content', () => {
    render(<ReportRecommendations />);
    
    expect(screen.getByText(/Revenue grew by 15%/i)).toBeInTheDocument();
    expect(screen.getByText(/Conversation rates were the strongest/i)).toBeInTheDocument();
  });

  it('renders View report button', () => {
    render(<ReportRecommendations />);
    
    expect(screen.getByText('View report')).toBeInTheDocument();
  });

  it('renders recommendation card with proper styling', () => {
    render(<ReportRecommendations />);
    
    const card = screen.getByText(/Revenue grew by 15%/i).closest('.bg-gray-50');
    expect(card).toBeInTheDocument();
    expect(card).toHaveClass('rounded-lg');
  });
});

