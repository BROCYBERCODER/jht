"use client";

import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        <h1 className="section-title">Our Services</h1>
        <p className="section-subtitle">Professional AC solutions for every need</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">AC Installation</h2>
            <p className="text-gray-600 mb-4">
              Professional installation of split, window, and portable AC units with complete warranty coverage.
            </p>
            <Link href="/services/book?type=installation" className="btn-primary">
              Book Installation
            </Link>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">AC Repair & Maintenance</h2>
            <p className="text-gray-600 mb-4">
              Quick diagnosis and repair service with genuine spare parts and professional warranty.
            </p>
            <Link href="/services/book?type=repair" className="btn-primary">
              Book Repair
            </Link>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">AMC Plans</h2>
            <p className="text-gray-600 mb-4">
              Annual Maintenance Contract with monthly service visits and priority emergency support.
            </p>
            <Link href="/services/book?type=amc" className="btn-primary">
              Subscribe to AMC
            </Link>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Emergency Service</h2>
            <p className="text-gray-600 mb-4">
              24/7 emergency AC repair service with quick response time and on-site diagnostics.
            </p>
            <Link href="/services/book?type=emergency" className="btn-primary">
              Call Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
