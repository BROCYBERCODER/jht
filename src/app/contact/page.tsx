"use client";

import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        <h1 className="section-title">Contact Us</h1>
        <p className="section-subtitle">We'd love to hear from you</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="card text-center">
            <FiPhone size={40} className="text-brand-primary mx-auto mb-4" />
            <h3 className="font-bold mb-2">Call Us</h3>
            <a href="tel:+918696777888" className="text-brand-primary hover:underline">
              +91 8696777888
            </a>
          </div>

          <div className="card text-center">
            <FiMail size={40} className="text-brand-primary mx-auto mb-4" />
            <h3 className="font-bold mb-2">Email Us</h3>
            <a href="mailto:jannatairsolution001@gmail.com" className="text-brand-primary hover:underline break-all">
              jannatairsolution001@gmail.com
            </a>
          </div>

          <div className="card text-center">
            <FiMapPin size={40} className="text-brand-primary mx-auto mb-4" />
            <h3 className="font-bold mb-2">Visit Us</h3>
            <p className="text-sm">
              B-1, B-2, Basement, Hotel Vijay Niwas,
              <br />
              Sansar Chandra Road, Jaipur 302001
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-md">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="input-field"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="input-field"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="input-field"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="input-field"
            />
            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
