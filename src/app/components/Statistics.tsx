"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface StatisticsData {
  value: number;
  percentage: number;
  change: number;
}

export default function Statistics() {
  const [conversionData, setConversionData] = useState<{ value: number }[]>([]);
  const [summary, setSummary] = useState<{ percentage: number; change: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStatistics() {
      try {
        // Fetch chart data
        const dataResponse = await fetch('/api/statistics');
        const data: StatisticsData[] = await dataResponse.json();
        setConversionData(data.map((item) => ({ value: item.value })));

        // Fetch summary (latest stats)
        const summaryResponse = await fetch('/api/statistics?summary=true');
        const summaryData = await summaryResponse.json();
        setSummary(summaryData);
      } catch (error) {
        console.error('Error fetching statistics:', error);
        // Fallback to empty data
        setConversionData([]);
        setSummary(null);
      } finally {
        setLoading(false);
      }
    }

    fetchStatistics();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Statistics Conversion
        </h2>
        <div className="flex items-center justify-center h-32">
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const displayPercentage = summary?.percentage ?? 94;
  const displayChange = summary?.change ?? -7.69;
  const isPositive = displayChange >= 0;

  return (
    <>
      {/* Conversion Statistics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Statistics Conversion
        </h2>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-4xl font-bold text-gray-900 mb-2">{displayPercentage}%</div>
            <span className={`text-sm px-2 py-1 rounded ${
              isPositive 
                ? 'text-green-600 bg-green-50' 
                : 'text-red-600 bg-red-50'
            }`}>
              {isPositive ? '+' : ''}{displayChange.toFixed(2)}%
            </span>
          </div>
          <div className="w-32 h-16">
            {conversionData.length > 0 ? (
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
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-gray-400">
                No data
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
