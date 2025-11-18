import { render, screen } from '@testing-library/react';
import Recommendations from '../Recommendations';

describe('Recommendations', () => {
  it('renders the recommendations title', () => {
    render(<Recommendations />);
    expect(screen.getByText('InsightFlow Recommendations')).toBeInTheDocument();
  });

  it('renders all three recommendation items', () => {
    render(<Recommendations />);
    
    expect(screen.getByText(/conversion rate dropped 3%/i)).toBeInTheDocument();
    expect(screen.getByText(/Revenue forecast exceeds targets/i)).toBeInTheDocument();
    expect(screen.getByText(/Customer churn is trending up/i)).toBeInTheDocument();
  });

  it('renders View report buttons for each recommendation', () => {
    render(<Recommendations />);
    
    const buttons = screen.getAllByText('View report');
    expect(buttons).toHaveLength(3);
  });

  it('renders recommendation cards with proper styling', () => {
    render(<Recommendations />);
    
    const cards = screen.getAllByText(/View report/i).map(btn => btn.closest('.bg-gray-50'));
    expect(cards).toHaveLength(3);
    cards.forEach(card => {
      expect(card).toHaveClass('rounded-lg');
    });
  });
});

