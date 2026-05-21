"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  return (
    <div className="min-h-screen bg-brand-light py-12">
      <div className="container-app">
        <div className="max-w-md mx-auto bg-white rounded-lg p-8 shadow-md">
          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b">
            <button
              onClick={() => setActiveTab("login")}
              className={`pb-4 font-bold ${
                activeTab === "login"
                  ? "border-b-2 border-brand-primary text-brand-primary"
                  : "text-gray-600"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`pb-4 font-bold ${
                activeTab === "register"
                  ? "border-b-2 border-brand-primary text-brand-primary"
                  : "text-gray-600"
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {activeTab === "login" && (
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter your password"
                />
              </div>
              <div className="text-sm">
                <Link href="#" className="text-brand-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <button type="submit" className="btn-primary w-full">
                Login
              </button>
            </form>
          )}

          {/* Register Form */}
          {activeTab === "register" && (
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Full Name</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Phone</label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Create a password"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
