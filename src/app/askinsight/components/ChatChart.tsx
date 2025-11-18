'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface ChartData {
  month: string;
  Product: number;
  Subscriptions: number;
}

interface ChatChartProps {
  title: string;
  data: ChartData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {`${entry.name}: $${entry.value.toLocaleString()}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ChatChart({ title, data }: ChatChartProps) {
  // Find the month with the highest Product value (April in the example)
  const maxProductMonth = data.length > 0 
    ? data.reduce((max, item) => item.Product > max.Product ? item : max)
    : { month: '', Product: 0 };
  const maxProductIndex = data.length > 0 
    ? data.findIndex(item => item.month === maxProductMonth.month)
    : -1;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">Statistics</h3>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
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
              domain={[0, 500000]}
              ticks={[0, 50000, 100000, 500000]}
              tickFormatter={(value) => {
                if (value === 0) return '0';
                if (value === 50000) return '50k';
                if (value === 100000) return '100k';
                if (value === 500000) return '500k';
                return '';
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            {maxProductIndex >= 0 && (
              <ReferenceLine
                x={data[maxProductIndex].month}
                stroke="#9ca3af"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
            )}
            <Line
              type="monotone"
              dataKey="Product"
              stroke="#ec4899"
              strokeWidth={2}
              dot={false}
              name="Product"
            />
            <Line
              type="monotone"
              dataKey="Subscriptions"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Subscriptions"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-pink-500"></div>
          <span className="text-sm text-gray-600">Product</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-sm text-gray-600">Subscriptions</span>
        </div>
      </div>
    </div>
  );
}

