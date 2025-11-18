import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { RevenueData } from "../../../../lib/types/database";

// Export the data fetching logic so it can be reused
export async function getRevenueData(): Promise<RevenueData[]> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const revenueCollection = db.collection('revenue');

    const revenueData = await revenueCollection
      .find({})
      .toArray();

    // Define day order for sorting
    const dayOrder: { [key: string]: number } = {
      MON: 1,
      TUE: 2,
      WED: 3,
      THU: 4,
      FRI: 5,
      SAT: 6,
      SUN: 7,
    };

    // Transform MongoDB documents to the expected format and sort by day
    return revenueData
      .map((doc) => ({
        day: doc.day,
        revenue: doc.revenue,
      }))
      .sort((a, b) => dayOrder[a.day] - dayOrder[b.day]);
  } catch (error) {
    console.error('Error fetching revenue data:', error);
    // Return empty array or fallback data on error
    return [];
  }
}

export async function GET(request: Request) {
  try {
    const revenueData = await getRevenueData();
    return NextResponse.json(revenueData);
  } catch (error) {
    console.error('Error in GET /api/revenue:', error);
    return NextResponse.json(
      { error: 'Failed to fetch revenue data' },
      { status: 500 }
    );
  }
}
