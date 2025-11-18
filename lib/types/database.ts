// Database types and interfaces

export interface SalesData {
  month: string;
  sales: number;
}

export interface RevenueData {
  day: string;
  revenue: number;
}

export interface SalesReportData {
  month: string;
  product: number;
  subscription: number;
  other: number;
}

export interface StatisticsData {
  value: number;
  percentage: number;
  change: number;
}

export interface ChurnData {
  value: number;
  percentage: number;
  change: number;
}

// MongoDB document interfaces
export interface SalesDocument {
  _id?: string;
  month: string;
  sales: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface RevenueDocument {
  _id?: string;
  day: string;
  revenue: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SalesReportDocument {
  _id?: string;
  month: string;
  product: number;
  subscription: number;
  other: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface StatisticsDocument {
  _id?: string;
  value: number;
  percentage: number;
  change: number;
  period: string; // e.g., "2024-01", "2024-02"
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ChurnDocument {
  _id?: string;
  value: number;
  percentage: number;
  change: number;
  period: string; // e.g., "2024-01", "2024-02"
  createdAt?: Date;
  updatedAt?: Date;
}

