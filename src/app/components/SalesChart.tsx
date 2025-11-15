"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Sample data for Sales Performance
const salesData = [
  { month: "JAN", sales: 1200 },
  { month: "FEB", sales: 1900 },
  { month: "MAR", sales: 3000 },
  { month: "APR", sales: 2800 },
  { month: "MAY", sales: 3200 },
  { month: "JUN", sales: 3500 },
  { month: "JUL", sales: 3800 },
  { month: "AUG", sales: 3348 },
  { month: "SEP", sales: 4000 },
  { month: "OCT", sales: 4200 },
  { month: "NOV", sales: 4500 },
  { month: "DEC", sales: 4700 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-900">
          {payload[0].payload.sales
            ? `${payload[0].payload.sales} sales`
            : payload[0].value}
        </p>
        {payload[0].payload.sales && (
          <p className="text-sm text-gray-600">
            ${payload[0].payload.sales * 2.5}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export default function SalesChart() {
  return (
    <>
      {/* Sales Performance Overview */}

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Sales performance overview
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">
                Sales 2022 $12.7k
              </span>
              <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
                1.3% VS LAST YEAR
              </span>
            </div>
          </div>
        </div>
        <div className="h-64 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 5000]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#9333ea"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded">
            Daily
          </button>
          <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded">
            Weekly
          </button>
          <button className="px-3 py-1 text-sm bg-gray-100 text-gray-900 rounded font-medium">
            Annually
          </button>
        </div>
      </div>
    </>
  );
}
