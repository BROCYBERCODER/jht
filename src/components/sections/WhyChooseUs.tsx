"use client";

import {
  FiCheck,
  FiShield,
  FiTruck,
  FiHeadphones,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: FiCheck,
      title: "GST Registered",
      description: "Government registered business with complete compliance",
    },
    {
      icon: FiShield,
      title: "Authentic Products",
      description: "100% original AC units and components with warranty",
    },
    {
      icon: FiTruck,
      title: "Fast Delivery",
      description: "Quick dispatch and same-day service in Jaipur",
    },
    {
      icon: FiHeadphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support via phone and WhatsApp",
    },
    {
      icon: FiAward,
      title: "Expert Team",
      description: "Trained technicians with 5+ years of experience",
    },
    {
      icon: FiTrendingUp,
      title: "Best Prices",
      description: "Competitive pricing with attractive bulk discounts",
    },
  ];

  return (
    <section className="py-16 bg-brand-light">
      <div className="container-app">
        <div className="text-center mb-12">
          <h2 className="section-title">Why Choose JANNAT AIR SOLUTION?</h2>
          <p className="section-subtitle">
            Your trusted partner for all AC needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="text-brand-primary mb-4">
                  <Icon size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Testimonials Preview */}
        <div className="mt-16 bg-white p-12 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-center mb-8 text-brand-dark">
            Customer Testimonials
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Raj Kumar",
                role: "Home Owner",
                text: "Excellent service and quality products. Installation was smooth and professional.",
                rating: 5,
              },
              {
                name: "Priya Sharma",
                role: "Business Owner",
                text: "Great for bulk orders. They handled our office AC installation perfectly.",
                rating: 5,
              },
              {
                name: "Vikram Singh",
                role: "Facility Manager",
                text: "Reliable support and maintenance services. Highly recommended!",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-4">
                  {"⭐".repeat(testimonial.rating)}
                </div>
                <p className="text-gray-600 italic mb-4">
                  "{testimonial.text}"
                </p>
                <div className="font-bold text-brand-dark">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
