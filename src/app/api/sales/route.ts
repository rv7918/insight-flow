import { NextResponse } from "next/server";

// Export the data fetching logic so it can be reused
export async function getSalesData() {
  // Hard code data for now - in production, fetch from database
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
  return salesData;
}

export async function GET(request: Request) {
  const salesData = await getSalesData();
  return NextResponse.json(salesData);
}
