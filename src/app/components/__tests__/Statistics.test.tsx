import { render, screen, waitFor } from '@testing-library/react';
import Statistics from '../Statistics';

// Mock fetch
global.fetch = jest.fn();

// Mock recharts
jest.mock('recharts', () => ({
  LineChart: ({ children }: { children: React.ReactNode }) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
}));

const mockStatisticsData = [
  { value: 98, percentage: 94, change: -7.69 },
  { value: 97, percentage: 94, change: -7.69 },
  { value: 96, percentage: 94, change: -7.69 },
];

const mockSummary = { percentage: 94, change: -7.69 };

describe('Statistics', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('displays loading state initially', () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {})); // Never resolves
    
    render(<Statistics />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders statistics data after loading', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => mockStatisticsData,
      })
      .mockResolvedValueOnce({
        json: async () => mockSummary,
      });

    render(<Statistics />);

    await waitFor(() => {
      expect(screen.getByText('Statistics Conversion')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('94%')).toBeInTheDocument();
      expect(screen.getByText('-7.69%')).toBeInTheDocument();
    });
  });

  it('displays error state when fetch fails', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

    render(<Statistics />);

    await waitFor(() => {
      expect(screen.getByText('Statistics Conversion')).toBeInTheDocument();
    });

    // Should show fallback values
    await waitFor(() => {
      expect(screen.getByText('94%')).toBeInTheDocument();
    });
  });

  it('renders chart when data is available', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => mockStatisticsData,
      })
      .mockResolvedValueOnce({
        json: async () => mockSummary,
      });

    render(<Statistics />);

    await waitFor(() => {
      expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    });
  });
});

