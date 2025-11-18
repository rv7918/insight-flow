// lib/mongodb.ts
import { MongoClient, MongoClientOptions } from "mongodb";

let uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to your .env.local");
}

// Remove quotes if present (dotenv sometimes includes them)
uri = uri.trim().replace(/^["']|["']$/g, '');

// Ensure connection string has proper query parameters
// Add database name if not present and MONGODB_DB is set
if (process.env.MONGODB_DB && !uri.match(/\/[^/?]+(\?|$)/)) {
  const dbName = process.env.MONGODB_DB.trim().replace(/^["']|["']$/g, '');
  // Replace ? with /dbname? or add /dbname if no query params
  if (uri.includes('?')) {
    uri = uri.replace('?', `/${dbName}?`);
  } else {
    uri = `${uri}/${dbName}`;
  }
}

// Ensure retryWrites and w parameters are in the connection string
if (!uri.includes('retryWrites')) {
  uri += (uri.includes('?') ? '&' : '?') + 'retryWrites=true&w=majority';
}

// MongoDB connection options
// For MongoDB Atlas SRV connections, TLS is automatically enabled
const options: MongoClientOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  // Don't override TLS settings for SRV connections - let the driver handle it
};

// Global is used here to maintain a cached connection in dev
let client: MongoClient;
let clientPromise: Promise<MongoClient>;

const globalWithMongo = global as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

if (process.env.NODE_ENV === "development") {
  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
