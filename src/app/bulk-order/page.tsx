"use client";

import Link from "next/link";

export default function BulkOrderPage() {
  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        <h1 className="section-title">Bulk Orders & Commercial Inquiries</h1>
        <p className="section-subtitle">
          Special pricing and solutions for large quantities and commercial projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Why Choose Us for Bulk Orders?</h2>
            <ul className="space-y-3 text-gray-600">
              <li>✓ Competitive bulk pricing</li>
              <li>✓ Quick dispatch and delivery</li>
              <li>✓ Dedicated account manager</li>
              <li>✓ Installation support included</li>
              <li>✓ Extended warranty options</li>
              <li>✓ Invoice with GST details</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-bold mb-6">Request a Quote</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Company Name"
                className="input-field"
              />
              <input
                type="email"
                placeholder="Email"
                className="input-field"
              />
              <input
                type="tel"
                placeholder="Contact Number"
                className="input-field"
              />
              <textarea
                placeholder="Project Details (products needed, quantity, timeline)"
                rows={4}
                className="input-field"
              />
              <button type="submit" className="btn-primary w-full">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-brand-primary text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Get Special Pricing for Bulk Orders</h2>
          <p className="mb-8">
            Contact our sales team to discuss your requirements and get customized solutions
          </p>
          <a href="tel:+918696777888" className="btn-primary bg-white text-brand-primary hover:bg-gray-100">
            Call Our Sales Team
          </a>
        </div>
      </div>
    </div>
  );
}
