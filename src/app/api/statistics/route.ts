import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { StatisticsData } from "../../../../lib/types/database";

// Export the data fetching logic so it can be reused
export async function getStatisticsData(): Promise<StatisticsData[]> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const statisticsCollection = db.collection('statistics');

    const statisticsData = await statisticsCollection
      .find({})
      .sort({ period: 1 }) // Sort by period
      .toArray();

    // Transform MongoDB documents to the expected format
    return statisticsData.map((doc) => ({
      value: doc.value,
      percentage: doc.percentage,
      change: doc.change,
    }));
  } catch (error) {
    console.error('Error fetching statistics data:', error);
    // Return empty array or fallback data on error
    return [];
  }
}

// Get the latest statistics summary
export async function getLatestStatistics(): Promise<{ percentage: number; change: number } | null> {
  try {
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    const statisticsCollection = db.collection('statistics');

    const latest = await statisticsCollection
      .findOne({}, { sort: { period: -1 } });

    if (!latest) return null;

    return {
      percentage: latest.percentage,
      change: latest.change,
    };
  } catch (error) {
    console.error('Error fetching latest statistics:', error);
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const summary = url.searchParams.get('summary');

    if (summary === 'true') {
      const latestStats = await getLatestStatistics();
      return NextResponse.json(latestStats);
    }

    const statisticsData = await getStatisticsData();
    return NextResponse.json(statisticsData);
  } catch (error) {
    console.error('Error in GET /api/statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics data' },
      { status: 500 }
    );
  }
}

