import { render, screen } from '@testing-library/react';
import SalesReportChart from '../SalesReportChart';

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
  { month: 'JAN', product: 120000, subscription: 80000, other: 40000 },
  { month: 'FEB', product: 150000, subscription: 95000, other: 50000 },
  { month: 'MAR', product: 180000, subscription: 110000, other: 60000 },
];

describe('SalesReportChart', () => {
  it('renders chart components', () => {
    render(<SalesReportChart data={mockData} />);
    
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<SalesReportChart data={[]} />);
    
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });

  it('renders multiple lines for different data types', () => {
    render(<SalesReportChart data={mockData} />);
    
    const lines = screen.getAllByTestId('line');
    expect(lines.length).toBeGreaterThanOrEqual(3); // product, subscription, other
  });
});

