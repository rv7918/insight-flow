import SalesReportChart from "./components/SalesReportChart";
import ReportRecommendations from "./components/ReportRecommendations";
import { getSalesReportData } from "../api/salesReport/route";

export default async function ReportsPage() {
  // Fetch data on the server
  const salesReportData = await getSalesReportData();

  return (
    <div className="p-8">
      {/* Header with filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <h1 className="text-3xl font-semibold text-gray-900">Report Builder</h1>
        <div className="flex flex-wrap items-center gap-3">
          {/* Filter Dropdowns */}
          <select id="date" aria-label="Date" className="pl-4 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Date</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 12 months</option>
          </select>
          <select id="region" aria-label="Region" autoComplete="off" className="pl-4 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Region</option>
            <option>North America</option>
            <option>Europe</option>
            <option>Asia</option>
          </select>
          <select id="product" aria-label="Product" className="pl-4 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Product</option>
            <option>All Products</option>
            <option>Product A</option>
            <option>Product B</option>
          </select>
          
          {/* Export Button */}
          <div className="relative">
            <button className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center gap-2">
              Export
              <svg
                className="w-4 h-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Statistics</h2>
          <p className="text-sm text-gray-600">Sales report</p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-6 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-600"></div>
            <span className="text-sm text-gray-700">Product sales</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-500"></div>
            <span className="text-sm text-gray-700">Subscription sales</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-sky-400"></div>
            <span className="text-sm text-gray-700">Other sales</span>
          </div>
        </div>

        {/* Timeframe Buttons */}
        <div className="flex gap-2 mb-6">
          <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
            7 days
          </button>
          <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
            30 days
          </button>
          <button className="px-4 py-2 text-sm bg-gray-100 text-gray-900 rounded-lg font-medium">
            12 months
          </button>
        </div>

        {/* Chart */}
        <SalesReportChart data={salesReportData} />
      </div>

      {/* InsightFlow Recommendations */}
      <ReportRecommendations />

      {/* Footer */}
      <p className="text-xs text-gray-500 mt-6">Data last synced 2 mins ago</p>
    </div>
  );
}

