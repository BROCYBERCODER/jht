"use client";

import Link from "next/link";
import {
  FiTool,
  FiRepeat,
  FiClock,
  FiMapPin,
} from "react-icons/fi";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "AC Installation",
      description: "Professional installation of new AC units with warranty",
      icon: FiTool,
      features: ["Expert technicians", "24 hours", "Free inspection"],
      href: "/services?type=installation",
    },
    {
      id: 2,
      title: "AC Repair & Maintenance",
      description: "Quick repair and regular maintenance services",
      icon: FiRepeat,
      features: ["Same-day service", "Genuine parts", "Warranty coverage"],
      href: "/services?type=repair",
    },
    {
      id: 3,
      title: "AMC Plans",
      description: "Annual Maintenance Contract for worry-free operation",
      icon: FiClock,
      features: ["Monthly service", "24/7 support", "Priority response"],
      href: "/services?type=amc",
    },
    {
      id: 4,
      title: "Emergency Service",
      description: "Round-the-clock emergency AC repair service",
      icon: FiMapPin,
      features: ["Quick response", "Licensed staff", "On-site diagnosis"],
      href: "/services?type=emergency",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-app">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Complete AC solutions for your comfort needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.id}
                href={service.href}
                className="card group hover:border-2 hover:border-brand-primary"
              >
                <div className="text-5xl text-brand-primary mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={40} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
                <ul className="space-y-1 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-gray-500 flex items-start gap-2">
                      <span className="text-brand-primary mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="text-brand-primary font-semibold text-sm">
                  Book Now →
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Need Professional Service?
          </h3>
          <p className="mb-6 text-gray-100">
            Our expert technicians are ready to help. Book your service appointment today.
          </p>
          <Link href="/services/book" className="btn-primary bg-white text-brand-primary hover:bg-gray-100">
            Book Service Now
          </Link>
        </div>
      </div>
    </section>
  );
}
