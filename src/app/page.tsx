import SalesChart from "./components/SalesChart";
import RevenueChart from "./components/RevenueChart";
import Recommendations from "./components/Recommendations";
import ChurnCard from "./components/ChurnCard";
import Statistics from "./components/Statistics";
import { getSalesData } from "./api/sales/route";
import { getRevenueData } from "./api/revenue/route";

export default async function Home() {
  // Fetch data on the server - directly import the function (better than fetch for internal APIs)
  const salesData = await getSalesData();
  const revenueData = await getRevenueData();
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">
        AI Insight Center
      </h1>

      {/* Top Row: Sales Performance and Revenue Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SalesChart data={salesData} />
        <RevenueChart data={revenueData} />
      </div>
      {/* Bottom Row: Recommendations and Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* InsightFlow Recommendations */}
        <Recommendations />

        {/* Statistics Cards */}
        <div className="space-y-6">
          {/* Churn Statistics */}
          <ChurnCard />
          <Statistics />
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-6">
          Data last synced 2 mins ago
        </p>
    </div>
  );
}
