import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { SalesData } from "../../../../lib/types/database";

// Export the data fetching logic so it can be reused
export async function getSalesData(): Promise<SalesData[]> {
  try {
    const client = await clientPromise;
    // Use MONGODB_DB from env if available, otherwise use default
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const salesCollection = db.collection('sales');

    const salesData = await salesCollection
      .find({})
      .sort({ month: 1 }) // Sort by month order
      .toArray();

    // Transform MongoDB documents to the expected format
    return salesData.map((doc) => ({
      month: doc.month,
      sales: doc.sales,
    }));
  } catch (error) {
    console.error('Error fetching sales data:', error);
    // Return empty array or fallback data on error
    return [];
  }
}

export async function GET(request: Request) {
  try {
    const salesData = await getSalesData();
    return NextResponse.json(salesData);
  } catch (error) {
    console.error('Error in GET /api/sales:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sales data' },
      { status: 500 }
    );
  }
}
