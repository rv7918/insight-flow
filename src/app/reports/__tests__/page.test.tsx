import { render, screen } from '@testing-library/react';
import ReportsPage from '../page';
import { getSalesReportData } from '../../api/salesReport/route';

// Mock the API function
jest.mock('../../api/salesReport/route', () => ({
  getSalesReportData: jest.fn(),
}));

// Mock child components
jest.mock('../components/SalesReportChart', () => {
  return function MockSalesReportChart({ data }: { data: any[] }) {
    return <div data-testid="sales-report-chart">Sales Report Chart ({data.length} items)</div>;
  };
});

jest.mock('../components/ReportRecommendations', () => {
  return function MockReportRecommendations() {
    return <div data-testid="report-recommendations">Report Recommendations</div>;
  };
});

const mockSalesReportData = [
  { month: 'JAN', product: 120000, subscription: 80000, other: 40000 },
  { month: 'FEB', product: 150000, subscription: 95000, other: 50000 },
];

describe('Reports Page', () => {
  beforeEach(() => {
    (getSalesReportData as jest.Mock).mockResolvedValue(mockSalesReportData);
  });

  it('renders the page title', async () => {
    const page = await ReportsPage();
    render(page);
    expect(screen.getByText('Report Builder')).toBeInTheDocument();
  });

  it('renders filter dropdowns', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByRole('combobox', { name: /date/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /region/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /product/i })).toBeInTheDocument();
  });

  it('renders export button', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByText('Export')).toBeInTheDocument();
  });

  it('renders statistics section', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByText('Statistics')).toBeInTheDocument();
    expect(screen.getByText('Sales report')).toBeInTheDocument();
  });

  it('renders legend items', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByText('Product sales')).toBeInTheDocument();
    expect(screen.getByText('Subscription sales')).toBeInTheDocument();
    expect(screen.getByText('Other sales')).toBeInTheDocument();
  });

  it('renders timeframe buttons', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByText('7 days')).toBeInTheDocument();
    expect(screen.getByText('30 days')).toBeInTheDocument();
    expect(screen.getByText('12 months')).toBeInTheDocument();
  });

  it('renders chart component with data', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByTestId('sales-report-chart')).toBeInTheDocument();
    expect(screen.getByText('Sales Report Chart (2 items)')).toBeInTheDocument();
  });

  it('renders recommendations component', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByTestId('report-recommendations')).toBeInTheDocument();
  });

  it('displays sync status', async () => {
    const page = await ReportsPage();
    render(page);
    
    expect(screen.getByText(/Data last synced/i)).toBeInTheDocument();
  });
});

