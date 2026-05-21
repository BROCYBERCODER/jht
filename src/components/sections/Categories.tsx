"use client";

import Link from "next/link";
import {
  FiBox,
  FiTool,
  FiSettings,
  FiWind,
} from "react-icons/fi";

export default function Categories() {
  const categories = [
    {
      id: 1,
      name: "AC Units",
      description: "Split, window, and portable AC systems",
      icon: FiWind,
      href: "/shop?category=ac-units",
      count: "250+ Products",
    },
    {
      id: 2,
      name: "Spare Parts",
      description: "Filters, compressors, and components",
      icon: FiBox,
      href: "/shop?category=spare-parts",
      count: "500+ Items",
    },
    {
      id: 3,
      name: "Installation",
      description: "Professional AC installation service",
      icon: FiTool,
      href: "/services?type=installation",
      count: "Book Now",
    },
    {
      id: 4,
      name: "Maintenance",
      description: "Repair, service, and AMC plans",
      icon: FiSettings,
      href: "/services?type=maintenance",
      count: "24/7 Available",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-app">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Services & Products</h2>
          <p className="section-subtitle">
            Complete air solution platform for all your AC needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                href={category.href}
                className="card hover:border-2 hover:border-brand-primary cursor-pointer group"
              >
                <div className="text-5xl text-brand-primary mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {category.description}
                </p>
                <div className="text-brand-primary font-semibold text-sm">
                  {category.count} →
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
