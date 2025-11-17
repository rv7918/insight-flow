import { NextResponse } from "next/server";

// Export the data fetching logic so it can be reused
export async function getRevenueData() {
  // Hard code data for now - in production, fetch from database
  const revenueData = [
    { day: "MON", revenue: 800 },
    { day: "TUE", revenue: 950 },
    { day: "WED", revenue: 1150 },
    { day: "THU", revenue: 1300 },
    { day: "FRI", revenue: 1400 },
    { day: "SAT", revenue: 1200 },
    { day: "SUN", revenue: 1100 },
  ];
  return revenueData;
}

export async function GET(request: Request) {
  const revenueData = await getRevenueData();
  return NextResponse.json(revenueData);
}
