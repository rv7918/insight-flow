"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Sample data for 12 months with three sales types
const salesData = [
  { month: "JAN", product: 120000, subscription: 80000, other: 40000 },
  { month: "FEB", product: 150000, subscription: 95000, other: 50000 },
  { month: "MAR", product: 180000, subscription: 110000, other: 60000 },
  { month: "APR", product: 220000, subscription: 130000, other: 70000 },
  { month: "MAY", product: 280000, subscription: 160000, other: 85000 },
  { month: "JUN", product: 350000, subscription: 200000, other: 100000 },
  { month: "JUL", product: 420000, subscription: 250000, other: 120000 },
  { month: "AUG", product: 500000, subscription: 300000, other: 140000 },
  { month: "SEP", product: 600000, subscription: 350000, other: 160000 },
  { month: "OCT", product: 750000, subscription: 420000, other: 180000 },
  { month: "NOV", product: 900000, subscription: 500000, other: 200000 },
  { month: "DEC", product: 1100000, subscription: 600000, other: 250000 },
];

// Custom formatter for Y-axis (logarithmic-like display)
const formatYAxis = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
  return value.toString();
};

// Custom tooltip
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: ${entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SalesReportChart() {
  return (
    <div className="h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
            tickFormatter={formatYAxis}
            domain={[0, 5000000]}
            ticks={[0, 50000, 100000, 500000, 1000000, 5000000]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="product"
            name="Product sales"
            stroke="#9333ea"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="subscription"
            name="Subscription sales"
            stroke="#ec4899"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="other"
            name="Other sales"
            stroke="#38bdf8"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

