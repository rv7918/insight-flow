import { render, screen } from '@testing-library/react';
import SalesChart from '../SalesChart';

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
  { month: 'JAN', sales: 1200 },
  { month: 'FEB', sales: 1900 },
  { month: 'MAR', sales: 3000 },
];

describe('SalesChart', () => {
  it('renders the chart title', () => {
    render(<SalesChart data={mockData} />);
    expect(screen.getByText('Sales performance overview')).toBeInTheDocument();
  });

  it('displays sales summary', () => {
    render(<SalesChart data={mockData} />);
    expect(screen.getByText(/Sales 2022 \$12.7k/i)).toBeInTheDocument();
    expect(screen.getByText(/1.3% VS LAST YEAR/i)).toBeInTheDocument();
  });

  it('renders time period buttons', () => {
    render(<SalesChart data={mockData} />);
    expect(screen.getByText('Daily')).toBeInTheDocument();
    expect(screen.getByText('Weekly')).toBeInTheDocument();
    expect(screen.getByText('Annually')).toBeInTheDocument();
  });

  it('renders chart components', () => {
    render(<SalesChart data={mockData} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<SalesChart data={[]} />);
    expect(screen.getByText('Sales performance overview')).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });
});

