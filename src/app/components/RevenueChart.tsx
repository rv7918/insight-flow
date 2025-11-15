'use client';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";

  // Sample data for Revenue Forecast
const revenueData = [
    { day: "MON", revenue: 800 },
    { day: "TUE", revenue: 950 },
    { day: "WED", revenue: 1150 },
    { day: "THU", revenue: 1300 },
    { day: "FRI", revenue: 1400 },
    { day: "SAT", revenue: 1200 },
    { day: "SUN", revenue: 1100 },
  ];
  

export default function RevenueChart() {
  return (
    <>
      {/* Revenue Forecast */}
      <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Revenue Forecast
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              Balance $6,345
            </span>
            <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
              1.3% VS LAST WEEK
            </span>
          </div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="day"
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
              domain={[0, 4000]}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                      <p className="text-sm font-medium text-gray-900">
                        {payload[0].value}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
    </>
  );
}