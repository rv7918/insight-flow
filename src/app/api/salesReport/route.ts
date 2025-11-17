import { NextResponse } from "next/server";

// Export the data fetching logic so it can be reused
export async function getSalesReportData() {
  // Hard code data for now - in production, fetch from database
  const salesReportData = [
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
  return salesReportData;
}

export async function GET(request: Request) {
  const salesReportData = await getSalesReportData();
  return NextResponse.json(salesReportData);
}
