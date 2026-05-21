"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiLogOut, FiHome, FiPackage, FiShoppingCart, FiUsers, FiFileText, FiSettings, FiTrendingUp } from "react-icons/fi";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminMenuItems = [
    { icon: FiHome, label: "Dashboard", href: "/admin" },
    { icon: FiPackage, label: "Products", href: "/admin/products" },
    { icon: FiShoppingCart, label: "Orders", href: "/admin/orders" },
    { icon: FiFileText, label: "Quotes", href: "/admin/quotes" },
    { icon: FiTrendingUp, label: "Services", href: "/admin/services" },
    { icon: FiUsers, label: "Customers", href: "/admin/customers" },
    { icon: FiTrendingUp, label: "Reports", href: "/admin/reports" },
    { icon: FiSettings, label: "Settings", href: "/admin/settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-brand-dark text-white transition-all duration-300 fixed h-screen left-0 top-0 z-40 flex flex-col overflow-y-auto`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-center h-20">
          <div className={`text-center ${sidebarOpen ? "" : "text-center"}`}>
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-lg">JAS</span>
            </div>
            {sidebarOpen && <p className="text-xs mt-2 truncate">ADMIN</p>}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {adminMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                title={item.label}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-700">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors text-sm">
            <FiLogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? "ml-64" : "ml-20"} flex-1 flex flex-col`}>
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {sidebarOpen ? (
              <FiX size={24} />
            ) : (
              <FiMenu size={24} />
            )}
          </button>
          <div className="text-right">
            <p className="text-sm text-gray-600">Welcome back!</p>
            <p className="font-semibold">Admin Panel</p>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
