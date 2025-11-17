"use client";

export default function ReportRecommendations() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        InsightFlow Recommendations
      </h2>
      <div className="space-y-4">
        <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700 flex-1">
            Revenue grew by 15% in the last 7 days, driven mainly by Region and
            Product. Conversation rates were the strongest on desktop devices,
            while churn decreased by 4% compared to the overall picture.
          </p>
          <button className="ml-4 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg whitespace-nowrap">
            View report
          </button>
        </div>
      </div>
    </div>
  );
}

