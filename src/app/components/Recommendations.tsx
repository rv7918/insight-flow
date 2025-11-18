"use client";

export default function Recommendations() {
  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          InsightFlow Recommendations
        </h2>
        <div className="space-y-4">
          <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 flex-1">
              Your conversion rate dropped 3% after the recent campaign —
              consider retargeting inactive users.
            </p>
            <button className="ml-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 hover:bg-slate-500 rounded-lg whitespace-nowrap">
              View report
            </button>
          </div>
          <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 flex-1">
              Revenue forecast exceeds targets; scale ad spend in top-performing
              regions.
            </p>
            <button className="ml-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 hover:bg-slate-500 rounded-lg whitespace-nowrap">
              View report
            </button>
          </div>
          <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 flex-1">
              Customer churn is trending up among new subscribers — review
              onboarding flow.
            </p>
            <button className="ml-4 px-4 py-2 text-sm font-medium text-white bg-slate-700 hover:bg-slate-500 rounded-lg whitespace-nowrap">
              View report
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
