"use client";

import Link from "next/link";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="container-app">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">JANNAT AIR SOLUTION</h3>
            <p className="text-gray-300 text-sm">
              Providing premium air conditioning systems, spare parts, and professional installation services across Jaipur.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-brand-primary hover:text-white transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-brand-primary hover:text-white transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-brand-primary hover:text-white transition">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/shop" className="hover:text-brand-primary transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-primary transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/services?type=installation" className="hover:text-brand-primary transition">
                  Installation
                </Link>
              </li>
              <li>
                <Link href="/services?type=repair" className="hover:text-brand-primary transition">
                  Repair & Maintenance
                </Link>
              </li>
              <li>
                <Link href="/services?type=amc" className="hover:text-brand-primary transition">
                  AMC Plans
                </Link>
              </li>
              <li>
                <Link href="/bulk-order" className="hover:text-brand-primary transition">
                  Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <FiPhone size={16} className="text-brand-primary" />
                <a href="tel:+918696777888" className="hover:text-brand-primary transition">
                  +91 8696777888
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FiMail size={16} className="text-brand-primary" />
                <a href="mailto:jannatairsolution001@gmail.com" className="hover:text-brand-primary transition">
                  jannatairsolution001@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <FiMapPin size={16} className="text-brand-primary mt-1 flex-shrink-0" />
                <p>
                  B-1, B-2, Basement, Plot No. A-B, Hotel Vijay Niwas,
                  <br />
                  Sansar Chandra Road, Jaipur 302001, Raj.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Trust Badges */}
          <div className="mb-8 flex flex-wrap gap-4 justify-center">
            <div className="text-center">
              <div className="text-xs text-gray-400">GST Registered</div>
              <div className="font-bold">GST: 08AASF1792L1ZL</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400">Authorized Dealer</div>
              <div className="font-bold">General Air Conditioners</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400">Professional Service</div>
              <div className="font-bold">24/7 Support</div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {currentYear} JANNAT AIR SOLUTION. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-brand-primary transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-brand-primary transition">
                Terms & Conditions
              </Link>
              <Link href="/gst-info" className="hover:text-brand-primary transition">
                GST Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
