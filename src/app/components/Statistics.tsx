"use client";

import { LineChart, Line, ResponsiveContainer } from "recharts";

// Sample data for Conversion trend - downward fluctuating trend
const conversionData = [
  { value: 98 },
  { value: 97 },
  { value: 98 },
  { value: 96 },
  { value: 97 },
  { value: 95 },
  { value: 96 },
  { value: 95 },
  { value: 94 },
  { value: 95 },
  { value: 94 },
  { value: 94 },
];
export default function Statistics() {
  return (
    <>
      {/* Conversion Statistics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Statistics Conversion
        </h2>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-4xl font-bold text-gray-900 mb-2">94%</div>
            <span className="text-sm text-red-600 bg-red-50 px-2 py-1 rounded">
              -7.69%
            </span>
          </div>
          <div className="w-32 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={conversionData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
