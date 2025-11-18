import { render, screen } from '@testing-library/react';
import RevenueChart from '../RevenueChart';

// Mock recharts
jest.mock('recharts', () => ({
  LineChart: ({ children }: { children: React.ReactNode }) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  CartesianGrid: () => <div data-testid="cartesian-grid" />,
  Tooltip: () => <div data-testid="tooltip" />,
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
}));

const mockData = [
  { day: 'MON', revenue: 800 },
  { day: 'TUE', revenue: 950 },
  { day: 'WED', revenue: 1150 },
];

describe('RevenueChart', () => {
  it('renders the chart title', () => {
    render(<RevenueChart data={mockData} />);
    expect(screen.getByText(/Revenue Forecast/i)).toBeInTheDocument();
  });

  it('displays revenue summary', () => {
    render(<RevenueChart data={mockData} />);
    expect(screen.getByText(/Balance \$6,345/i)).toBeInTheDocument();
    expect(screen.getByText(/1\.3% VS LAST WEEK/i)).toBeInTheDocument();
  });

  it('renders chart components', () => {
    render(<RevenueChart data={mockData} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<RevenueChart data={[]} />);
    expect(screen.getByText(/Revenue Forecast/i)).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });
});

