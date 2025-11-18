import { render, screen, waitFor } from '@testing-library/react';
import ChurnCard from '../ChurnCard';

// Mock fetch
global.fetch = jest.fn();

// Mock recharts
jest.mock('recharts', () => ({
  LineChart: ({ children }: { children: React.ReactNode }) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
}));

const mockChurnData = [
  { value: 45, percentage: 67, change: 21.01 },
  { value: 48, percentage: 67, change: 21.01 },
  { value: 50, percentage: 67, change: 21.01 },
];

const mockSummary = { percentage: 67, change: 21.01 };

describe('ChurnCard', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('displays loading state initially', () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {})); // Never resolves
    
    render(<ChurnCard />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders churn data after loading', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => mockChurnData,
      })
      .mockResolvedValueOnce({
        json: async () => mockSummary,
      });

    render(<ChurnCard />);

    await waitFor(() => {
      expect(screen.getByText('Statistics Churn')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('67%')).toBeInTheDocument();
      expect(screen.getByText('+21.01%')).toBeInTheDocument();
    });
  });

  it('displays positive change with green styling', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => mockChurnData,
      })
      .mockResolvedValueOnce({
        json: async () => mockSummary,
      });

    render(<ChurnCard />);

    await waitFor(() => {
      const changeElement = screen.getByText('+21.01%');
      expect(changeElement).toHaveClass('text-green-600');
    });
  });

  it('renders chart when data is available', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => mockChurnData,
      })
      .mockResolvedValueOnce({
        json: async () => mockSummary,
      });

    render(<ChurnCard />);

    await waitFor(() => {
      expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    });
  });
});

