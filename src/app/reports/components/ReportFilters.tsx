"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ReportFilters() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Filter Dropdowns */}
      <Select defaultValue="date">
        <SelectTrigger aria-label="Date" className="w-[140px]">
          <SelectValue placeholder="Date" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="date">Date</SelectItem>
          <SelectItem value="last-7-days">Last 7 days</SelectItem>
          <SelectItem value="last-30-days">Last 30 days</SelectItem>
          <SelectItem value="last-12-months">Last 12 months</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="region">
        <SelectTrigger aria-label="Region" className="w-[140px]">
          <SelectValue placeholder="Region" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="region">Region</SelectItem>
          <SelectItem value="north-america">North America</SelectItem>
          <SelectItem value="europe">Europe</SelectItem>
          <SelectItem value="asia">Asia</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="product">
        <SelectTrigger aria-label="Product" className="w-[140px]">
          <SelectValue placeholder="Product" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="product">Product</SelectItem>
          <SelectItem value="all-products">All Products</SelectItem>
          <SelectItem value="product-a">Product A</SelectItem>
          <SelectItem value="product-b">Product B</SelectItem>
        </SelectContent>
      </Select>

      {/* Export Button */}
      <div className="relative">
        <button className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center gap-2">
          Export
          <svg
            className="w-4 h-4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

