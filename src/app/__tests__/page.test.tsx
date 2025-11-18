import { render, screen } from '@testing-library/react';
import Home from '../page';
import { getSalesData } from '../api/sales/route';
import { getRevenueData } from '../api/revenue/route';

// Mock the API functions
jest.mock('../api/sales/route', () => ({
  getSalesData: jest.fn(),
}));

jest.mock('../api/revenue/route', () => ({
  getRevenueData: jest.fn(),
}));

// Mock child components
jest.mock('../components/SalesChart', () => {
  return function MockSalesChart({ data }: { data: any[] }) {
    return <div data-testid="sales-chart">Sales Chart ({data.length} items)</div>;
  };
});

jest.mock('../components/RevenueChart', () => {
  return function MockRevenueChart({ data }: { data: any[] }) {
    return <div data-testid="revenue-chart">Revenue Chart ({data.length} items)</div>;
  };
});

jest.mock('../components/Recommendations', () => {
  return function MockRecommendations() {
    return <div data-testid="recommendations">Recommendations</div>;
  };
});

jest.mock('../components/ChurnCard', () => {
  return function MockChurnCard() {
    return <div data-testid="churn-card">Churn Card</div>;
  };
});

jest.mock('../components/Statistics', () => {
  return function MockStatistics() {
    return <div data-testid="statistics">Statistics</div>;
  };
});

const mockSalesData = [
  { month: 'JAN', sales: 1200 },
  { month: 'FEB', sales: 1900 },
];

const mockRevenueData = [
  { day: 'MON', revenue: 800 },
  { day: 'TUE', revenue: 950 },
];

describe('Home Page', () => {
  beforeEach(() => {
    (getSalesData as jest.Mock).mockResolvedValue(mockSalesData);
    (getRevenueData as jest.Mock).mockResolvedValue(mockRevenueData);
  });

  it('renders the page title', async () => {
    const page = await Home();
    render(page);
    expect(screen.getByText('AI Insight Center')).toBeInTheDocument();
  });

  it('renders all main components', async () => {
    const page = await Home();
    render(page);
    
    expect(screen.getByTestId('sales-chart')).toBeInTheDocument();
    expect(screen.getByTestId('revenue-chart')).toBeInTheDocument();
    expect(screen.getByTestId('recommendations')).toBeInTheDocument();
    expect(screen.getByTestId('churn-card')).toBeInTheDocument();
    expect(screen.getByTestId('statistics')).toBeInTheDocument();
  });

  it('passes data to chart components', async () => {
    const page = await Home();
    render(page);
    
    expect(screen.getByText('Sales Chart (2 items)')).toBeInTheDocument();
    expect(screen.getByText('Revenue Chart (2 items)')).toBeInTheDocument();
  });

  it('displays sync status', async () => {
    const page = await Home();
    render(page);
    
    expect(screen.getByText(/Data last synced/i)).toBeInTheDocument();
  });

  it('fetches data from API', async () => {
    await Home();
    
    expect(getSalesData).toHaveBeenCalled();
    expect(getRevenueData).toHaveBeenCalled();
  });
});

