import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { SalesReportData } from "../../../../lib/types/database";

// Export the data fetching logic so it can be reused
export async function getSalesReportData(): Promise<SalesReportData[]> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const salesReportCollection = db.collection('salesReport');

    const salesReportData = await salesReportCollection
      .find({})
      .sort({ month: 1 }) // Sort by month order
      .toArray();

    // Transform MongoDB documents to the expected format
    return salesReportData.map((doc) => ({
      month: doc.month,
      product: doc.product,
      subscription: doc.subscription,
      other: doc.other,
    }));
  } catch (error) {
    console.error('Error fetching sales report data:', error);
    // Return empty array or fallback data on error
    return [];
  }
}

export async function GET(request: Request) {
  try {
    const salesReportData = await getSalesReportData();
    return NextResponse.json(salesReportData);
  } catch (error) {
    console.error('Error in GET /api/salesReport:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sales report data' },
      { status: 500 }
    );
  }
}
