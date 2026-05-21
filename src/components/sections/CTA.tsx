"use client";

import Link from "next/link";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-brand-secondary to-brand-primary text-white">
      <div className="container-app">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Upgrade Your Cooling?
          </h2>
          <p className="text-xl text-gray-100 mb-12">
            Contact us today for a free consultation or browse our complete catalog of AC products and services.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Quick Contact Options */}
            <Link
              href="tel:+918696777888"
              className="bg-white text-brand-primary rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
            >
              <FiPhone size={32} className="mx-auto mb-3" />
              <div className="font-bold mb-2">Call Us</div>
              <div className="text-sm">+91 8696777888</div>
            </Link>

            <a
              href="https://wa.me/918696777888"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-brand-primary rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
            >
              <FaWhatsapp size={32} className="mx-auto mb-3" />
              <div className="font-bold mb-2">WhatsApp</div>
              <div className="text-sm">Quick Chat</div>
            </a>

            <a
              href="mailto:jannatairsolution001@gmail.com"
              className="bg-white text-brand-primary rounded-lg p-6 hover:shadow-lg transition cursor-pointer"
            >
              <FiMail size={32} className="mx-auto mb-3" />
              <div className="font-bold mb-2">Email</div>
              <div className="text-sm">jannatairsolution001@gmail.com</div>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary bg-white text-brand-primary hover:bg-gray-100 px-8 py-3">
              Browse Products
            </Link>
            <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-brand-primary px-8 py-3">
              Contact Us
            </Link>
          </div>

          {/* Newsletter */}
          <div className="mt-16 max-w-md mx-auto">
            <p className="mb-4 text-sm">Subscribe for updates and exclusive offers</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-lg text-brand-dark focus:outline-none"
              />
              <button className="bg-white text-brand-primary font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
