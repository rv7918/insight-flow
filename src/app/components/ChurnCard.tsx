"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

// Sample data for Churn trend - upward fluctuating trend
const churnData = [
  { value: 45 },
  { value: 48 },
  { value: 46 },
  { value: 52 },
  { value: 50 },
  { value: 55 },
  { value: 58 },
  { value: 56 },
  { value: 62 },
  { value: 60 },
  { value: 65 },
  { value: 67 },
];
export default function ChurnCard() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Statistics Churn
      </h2>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-4xl font-bold text-gray-900 mb-2">67%</div>
          <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
            +21.01%
          </span>
        </div>
        <div className="w-32 h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={churnData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
