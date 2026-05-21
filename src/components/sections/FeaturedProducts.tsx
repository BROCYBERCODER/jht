"use client";

import Link from "next/link";
import { FiShoppingCart, FiHeart } from "react-icons/fi";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "General 1.5 Ton Split AC",
      price: "₹28,999",
      originalPrice: "₹32,999",
      rating: 4.5,
      reviews: 128,
      image: "🎯",
      inStock: true,
    },
    {
      id: 2,
      name: "AC Compressor Assembly",
      price: "₹8,499",
      originalPrice: "₹10,999",
      rating: 4.3,
      reviews: 65,
      image: "⚙️",
      inStock: true,
    },
    {
      id: 3,
      name: "Premium Air Filter Pack",
      price: "₹1,299",
      originalPrice: "₹1,799",
      rating: 4.7,
      reviews: 234,
      image: "🌬️",
      inStock: true,
    },
    {
      id: 4,
      name: "AC Installation Kit",
      price: "₹3,999",
      originalPrice: "₹4,999",
      rating: 4.4,
      reviews: 89,
      image: "🔧",
      inStock: true,
    },
  ];

  return (
    <section className="py-16 bg-brand-light">
      <div className="container-app">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              Best-selling AC systems and components
            </p>
          </div>
          <Link
            href="/shop"
            className="text-brand-primary font-bold hover:underline hidden md:block"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="card">
              {/* Product Image */}
              <div className="w-full h-48 bg-white rounded-lg flex items-center justify-center mb-4 text-6xl">
                {product.image}
              </div>

              {/* Product Info */}
              <h3 className="font-bold text-lg text-brand-dark mb-2 line-clamp-2">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {"⭐".repeat(Math.floor(product.rating))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-brand-primary">
                    {product.price}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    {product.originalPrice}
                  </span>
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-4">
                <span className={`text-sm font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? "✓ In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-2">
                  <FiShoppingCart size={16} />
                  Add to Cart
                </button>
                <button className="btn-outline py-2 px-3 border-brand-primary text-brand-primary">
                  <FiHeart size={18} />
                </button>
              </div>

              {/* Quick Quote Button */}
              <button className="w-full mt-2 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                Quick Quote
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/shop" className="btn-primary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
