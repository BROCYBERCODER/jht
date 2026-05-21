"use client";

import { useState } from "react";
import { FiFilter, FiGrid, FiList } from "react-icons/fi";

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState({
    category: "all",
    priceRange: "all",
    brand: "all",
    inStock: true,
  });

  const products = [
    {
      id: 1,
      name: "General 1.5 Ton Split AC",
      category: "ac-units",
      price: 28999,
      originalPrice: 32999,
      brand: "General",
      rating: 4.5,
      reviews: 128,
      inStock: true,
    },
    {
      id: 2,
      name: "General 2 Ton Window AC",
      category: "ac-units",
      price: 18999,
      originalPrice: 21999,
      brand: "General",
      rating: 4.3,
      reviews: 92,
      inStock: true,
    },
    {
      id: 3,
      name: "AC Compressor Assembly",
      category: "spare-parts",
      price: 8499,
      originalPrice: 10999,
      brand: "General",
      rating: 4.2,
      reviews: 65,
      inStock: true,
    },
    {
      id: 4,
      name: "Premium Air Filter Pack (5-piece)",
      category: "spare-parts",
      price: 1299,
      originalPrice: 1799,
      brand: "Generic",
      rating: 4.7,
      reviews: 234,
      inStock: true,
    },
    {
      id: 5,
      name: "AC Installation Kit",
      category: "spare-parts",
      price: 3999,
      originalPrice: 4999,
      brand: "Generic",
      rating: 4.4,
      reviews: 89,
      inStock: true,
    },
    {
      id: 6,
      name: "Air Cooler (Desert Cooler)",
      category: "air-coolers",
      price: 5999,
      originalPrice: 7999,
      brand: "Symphony",
      rating: 4.1,
      reviews: 156,
      inStock: true,
    },
  ];

  const categories = ["All", "AC Units", "Spare Parts", "Air Coolers"];
  const brands = ["All", "General", "Generic", "Symphony"];
  const priceRanges = ["All", "Under 5k", "5k-15k", "15k-30k", "30k+"];

  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="section-title">Products & Solutions</h1>
          <p className="section-subtitle">
            Browse our complete catalog of AC systems, spare parts, and accessories
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <FiFilter size={20} className="text-brand-primary" />
                <h2 className="font-bold text-lg">Filters</h2>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-bold mb-3 text-brand-dark">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="category" className="w-4 h-4" />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="font-bold mb-3 text-brand-dark">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-bold mb-3 text-brand-dark">Price</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="w-4 h-4" />
                      <span className="text-sm">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* In Stock Filter */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                  <span className="text-sm font-medium">In Stock Only</span>
                </label>
              </div>

              {/* Reset Filters */}
              <button className="w-full mt-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm">
                Reset Filters
              </button>
            </div>
          </div>

          {/* Products Section */}
          <div className="lg:col-span-3">
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                Showing <strong>{products.length}</strong> products
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-brand-primary text-white" : "bg-gray-200"}`}
                >
                  <FiGrid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-brand-primary text-white" : "bg-gray-200"}`}
                >
                  <FiList size={20} />
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {products.map((product) => (
                <div key={product.id} className="card">
                  <div className="w-full h-40 bg-gray-200 rounded-lg flex items-center justify-center mb-4 text-4xl">
                    📦
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    {"⭐".repeat(Math.floor(product.rating))}
                    <span className="text-sm text-gray-600">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-brand-primary">
                      ₹{product.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <button className="w-full btn-primary py-2 text-sm">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
