// Seed script to populate MongoDB with initial data
// IMPORTANT: Load environment variables BEFORE importing mongodb
import { config } from 'dotenv';
import { resolve } from 'path';

async function seedDatabase() {
  // Load environment variables from .env.local FIRST
  const envPath = resolve(process.cwd(), '.env.local');
  const result = config({ path: envPath });

  if (result.error) {
    console.error('❌ Error loading .env.local file:', result.error.message);
    console.error('   Make sure .env.local exists in the project root');
    process.exit(1);
  }

  // Verify MONGODB_URI is loaded
  if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI not found in .env.local');
    console.error('   Please add: MONGODB_URI=your_connection_string');
    process.exit(1);
  }

  console.log('✅ Environment variables loaded successfully');
  console.log(`   MongoDB URI: ${process.env.MONGODB_URI.substring(0, 20)}...`);

  // Now import mongodb after env vars are loaded using dynamic import
  const { default: clientPromise } = await import('../lib/mongodb');
  try {
    const client = await clientPromise;
    // Use MONGODB_DB from env if available, otherwise use default or from connection string
    const dbName = process.env.MONGODB_DB || 'insightFlow';
    const db = client.db(dbName);
    
    console.log(`📊 Using database: ${dbName}`);

    console.log('🌱 Starting database seed...');

    // Sales data collection
    const salesCollection = db.collection('sales');
    const salesData = [
      { month: "JAN", sales: 1200, createdAt: new Date(), updatedAt: new Date() },
      { month: "FEB", sales: 1900, createdAt: new Date(), updatedAt: new Date() },
      { month: "MAR", sales: 3000, createdAt: new Date(), updatedAt: new Date() },
      { month: "APR", sales: 2800, createdAt: new Date(), updatedAt: new Date() },
      { month: "MAY", sales: 3200, createdAt: new Date(), updatedAt: new Date() },
      { month: "JUN", sales: 3500, createdAt: new Date(), updatedAt: new Date() },
      { month: "JUL", sales: 3800, createdAt: new Date(), updatedAt: new Date() },
      { month: "AUG", sales: 3348, createdAt: new Date(), updatedAt: new Date() },
      { month: "SEP", sales: 4000, createdAt: new Date(), updatedAt: new Date() },
      { month: "OCT", sales: 4200, createdAt: new Date(), updatedAt: new Date() },
      { month: "NOV", sales: 4500, createdAt: new Date(), updatedAt: new Date() },
      { month: "DEC", sales: 4700, createdAt: new Date(), updatedAt: new Date() },
    ];

    // Revenue data collection
    const revenueCollection = db.collection('revenue');
    const revenueData = [
      { day: "MON", revenue: 800, createdAt: new Date(), updatedAt: new Date() },
      { day: "TUE", revenue: 950, createdAt: new Date(), updatedAt: new Date() },
      { day: "WED", revenue: 1150, createdAt: new Date(), updatedAt: new Date() },
      { day: "THU", revenue: 1300, createdAt: new Date(), updatedAt: new Date() },
      { day: "FRI", revenue: 1400, createdAt: new Date(), updatedAt: new Date() },
      { day: "SAT", revenue: 1200, createdAt: new Date(), updatedAt: new Date() },
      { day: "SUN", revenue: 1100, createdAt: new Date(), updatedAt: new Date() },
    ];

    // Sales report data collection
    const salesReportCollection = db.collection('salesReport');
    const salesReportData = [
      { month: "JAN", product: 120000, subscription: 80000, other: 40000, createdAt: new Date(), updatedAt: new Date() },
      { month: "FEB", product: 150000, subscription: 95000, other: 50000, createdAt: new Date(), updatedAt: new Date() },
      { month: "MAR", product: 180000, subscription: 110000, other: 60000, createdAt: new Date(), updatedAt: new Date() },
      { month: "APR", product: 220000, subscription: 130000, other: 70000, createdAt: new Date(), updatedAt: new Date() },
      { month: "MAY", product: 280000, subscription: 160000, other: 85000, createdAt: new Date(), updatedAt: new Date() },
      { month: "JUN", product: 350000, subscription: 200000, other: 100000, createdAt: new Date(), updatedAt: new Date() },
      { month: "JUL", product: 420000, subscription: 250000, other: 120000, createdAt: new Date(), updatedAt: new Date() },
      { month: "AUG", product: 500000, subscription: 300000, other: 140000, createdAt: new Date(), updatedAt: new Date() },
      { month: "SEP", product: 600000, subscription: 350000, other: 160000, createdAt: new Date(), updatedAt: new Date() },
      { month: "OCT", product: 750000, subscription: 420000, other: 180000, createdAt: new Date(), updatedAt: new Date() },
      { month: "NOV", product: 900000, subscription: 500000, other: 200000, createdAt: new Date(), updatedAt: new Date() },
      { month: "DEC", product: 1100000, subscription: 600000, other: 250000, createdAt: new Date(), updatedAt: new Date() },
    ];

    // Statistics data collection
    const statisticsCollection = db.collection('statistics');
    const statisticsData = [
      { value: 98, percentage: 94, change: -7.69, period: "2024-01", createdAt: new Date(), updatedAt: new Date() },
      { value: 97, percentage: 94, change: -7.69, period: "2024-02", createdAt: new Date(), updatedAt: new Date() },
      { value: 98, percentage: 94, change: -7.69, period: "2024-03", createdAt: new Date(), updatedAt: new Date() },
      { value: 96, percentage: 94, change: -7.69, period: "2024-04", createdAt: new Date(), updatedAt: new Date() },
      { value: 97, percentage: 94, change: -7.69, period: "2024-05", createdAt: new Date(), updatedAt: new Date() },
      { value: 95, percentage: 94, change: -7.69, period: "2024-06", createdAt: new Date(), updatedAt: new Date() },
      { value: 96, percentage: 94, change: -7.69, period: "2024-07", createdAt: new Date(), updatedAt: new Date() },
      { value: 95, percentage: 94, change: -7.69, period: "2024-08", createdAt: new Date(), updatedAt: new Date() },
      { value: 94, percentage: 94, change: -7.69, period: "2024-09", createdAt: new Date(), updatedAt: new Date() },
      { value: 95, percentage: 94, change: -7.69, period: "2024-10", createdAt: new Date(), updatedAt: new Date() },
      { value: 94, percentage: 94, change: -7.69, period: "2024-11", createdAt: new Date(), updatedAt: new Date() },
      { value: 94, percentage: 94, change: -7.69, period: "2024-12", createdAt: new Date(), updatedAt: new Date() },
    ];

    // Churn data collection
    const churnCollection = db.collection('churn');
    const churnData = [
      { value: 45, percentage: 67, change: 21.01, period: "2024-01", createdAt: new Date(), updatedAt: new Date() },
      { value: 48, percentage: 67, change: 21.01, period: "2024-02", createdAt: new Date(), updatedAt: new Date() },
      { value: 46, percentage: 67, change: 21.01, period: "2024-03", createdAt: new Date(), updatedAt: new Date() },
      { value: 52, percentage: 67, change: 21.01, period: "2024-04", createdAt: new Date(), updatedAt: new Date() },
      { value: 50, percentage: 67, change: 21.01, period: "2024-05", createdAt: new Date(), updatedAt: new Date() },
      { value: 55, percentage: 67, change: 21.01, period: "2024-06", createdAt: new Date(), updatedAt: new Date() },
      { value: 58, percentage: 67, change: 21.01, period: "2024-07", createdAt: new Date(), updatedAt: new Date() },
      { value: 56, percentage: 67, change: 21.01, period: "2024-08", createdAt: new Date(), updatedAt: new Date() },
      { value: 62, percentage: 67, change: 21.01, period: "2024-09", createdAt: new Date(), updatedAt: new Date() },
      { value: 60, percentage: 67, change: 21.01, period: "2024-10", createdAt: new Date(), updatedAt: new Date() },
      { value: 65, percentage: 67, change: 21.01, period: "2024-11", createdAt: new Date(), updatedAt: new Date() },
      { value: 67, percentage: 67, change: 21.01, period: "2024-12", createdAt: new Date(), updatedAt: new Date() },
    ];

    // Clear existing data (optional - comment out if you want to keep existing data)
    await salesCollection.deleteMany({});
    await revenueCollection.deleteMany({});
    await salesReportCollection.deleteMany({});
    await statisticsCollection.deleteMany({});
    await churnCollection.deleteMany({});

    // Insert data
    await salesCollection.insertMany(salesData);
    console.log('✅ Seeded sales data');

    await revenueCollection.insertMany(revenueData);
    console.log('✅ Seeded revenue data');

    await salesReportCollection.insertMany(salesReportData);
    console.log('✅ Seeded sales report data');

    await statisticsCollection.insertMany(statisticsData);
    console.log('✅ Seeded statistics data');

    await churnCollection.insertMany(churnData);
    console.log('✅ Seeded churn data');

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

