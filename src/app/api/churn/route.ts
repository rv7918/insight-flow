import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { ChurnData } from "../../../../lib/types/database";

// Export the data fetching logic so it can be reused
export async function getChurnData(): Promise<ChurnData[]> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const churnCollection = db.collection('churn');

    const churnData = await churnCollection
      .find({})
      .sort({ period: 1 }) // Sort by period
      .toArray();

    // Transform MongoDB documents to the expected format
    return churnData.map((doc) => ({
      value: doc.value,
      percentage: doc.percentage,
      change: doc.change,
    }));
  } catch (error) {
    console.error('Error fetching churn data:', error);
    // Return empty array or fallback data on error
    return [];
  }
}

// Get the latest churn summary
export async function getLatestChurn(): Promise<{ percentage: number; change: number } | null> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const churnCollection = db.collection('churn');

    const latest = await churnCollection
      .findOne({}, { sort: { period: -1 } });

    if (!latest) return null;

    return {
      percentage: latest.percentage,
      change: latest.change,
    };
  } catch (error) {
    console.error('Error fetching latest churn:', error);
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const summary = url.searchParams.get('summary');

    if (summary === 'true') {
      const latestChurn = await getLatestChurn();
      return NextResponse.json(latestChurn);
    }

    const churnData = await getChurnData();
    return NextResponse.json(churnData);
  } catch (error) {
    console.error('Error in GET /api/churn:', error);
    return NextResponse.json(
      { error: 'Failed to fetch churn data' },
      { status: 500 }
    );
  }
}

