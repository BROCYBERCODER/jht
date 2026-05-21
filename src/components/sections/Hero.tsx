"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white py-20">
      <div className="container-app">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Cool Comfort, Professional Service
            </h1>
            <p className="text-xl text-gray-100 mb-8">
              Premium AC systems, spare parts, and expert installation across Jaipur. 
              Your trusted air solution partner for 24/7 cooling excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="btn-primary flex items-center justify-center gap-2 bg-white text-brand-primary hover:bg-gray-100">
                Shop Now
                <FiArrowRight size={20} />
              </Link>
              <Link href="/services" className="btn-outline border-white text-white hover:bg-white hover:text-brand-primary">
                Book Service
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 mt-12 text-sm">
              <div>
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-gray-200">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-gray-200">Installations</div>
              </div>
              <div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-gray-200">Support</div>
              </div>
            </div>
          </div>

          {/* Right - Placeholder for Hero Image */}
          <div className="bg-white rounded-lg p-8 flex items-center justify-center min-h-80">
            <div className="text-center text-gray-400">
              <div className="text-6xl mb-2">❄️</div>
              <p>Hero Image/Video Placeholder</p>
              <p className="text-sm">Replace with actual AC product image</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
