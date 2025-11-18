import { render, screen } from '@testing-library/react';
import ChatChart from '../ChatChart';

// Mock recharts
jest.mock('recharts', () => ({
  LineChart: ({ children }: { children: React.ReactNode }) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  CartesianGrid: () => <div data-testid="cartesian-grid" />,
  Tooltip: () => <div data-testid="tooltip" />,
  ReferenceLine: () => <div data-testid="reference-line" />,
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
}));

const mockData = [
  { month: 'Jan', Product: 80000, Subscriptions: 40000 },
  { month: 'Feb', Product: 90000, Subscriptions: 52000 },
  { month: 'Mar', Product: 70000, Subscriptions: 35000 },
];

describe('ChatChart', () => {
  it('renders the chart title', () => {
    render(<ChatChart title="Total sales" data={mockData} />);
    expect(screen.getByText('Total sales')).toBeInTheDocument();
  });

  it('renders statistics heading', () => {
    render(<ChatChart title="Total sales" data={mockData} />);
    expect(screen.getByText('Statistics')).toBeInTheDocument();
  });

  it('renders chart components', () => {
    render(<ChatChart title="Total sales" data={mockData} />);
    
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
  });

  it('renders legend items', () => {
    render(<ChatChart title="Total sales" data={mockData} />);
    
    expect(screen.getByText('Product')).toBeInTheDocument();
    expect(screen.getByText('Subscriptions')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<ChatChart title="Total sales" data={[]} />);
    
    expect(screen.getByText('Total sales')).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });
});

