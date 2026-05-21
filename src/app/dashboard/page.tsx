"use client";

import { useState } from "react";
import Link from "next/link";
import { FiUser, FiShoppingCart, FiFileText, FiSettings, FiLogOut, FiEdit2, FiDownload } from "react-icons/fi";

interface DashboardTab {
  id: string;
  label: string;
  icon: any;
}

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs: DashboardTab[] = [
    { id: "overview", label: "Overview", icon: FiUser },
    { id: "orders", label: "Orders", icon: FiShoppingCart },
    { id: "invoices", label: "Invoices", icon: FiFileText },
    { id: "settings", label: "Settings", icon: FiSettings },
  ];

  const userOrders = [
    { id: "#ORD-001", date: "2026-04-19", amount: "₹28,999", status: "Delivered" },
    { id: "#ORD-002", date: "2026-04-15", amount: "₹15,500", status: "Delivered" },
  ];

  const userInvoices = [
    { id: "INV-001", date: "2026-04-19", amount: "₹28,999", status: "Paid" },
    { id: "INV-002", date: "2026-04-15", amount: "₹15,500", status: "Paid" },
  ];

  return (
    <div className="min-h-screen bg-brand-light py-8">
      <div className="container-app">
        <h1 className="section-title">My Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  RK
                </div>
                <div>
                  <p className="font-bold">Raj Kumar</p>
                  <p className="text-sm text-gray-600">raj@example.com</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? "bg-brand-primary text-white"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <Icon size={20} />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>

              <button className="w-full mt-6 flex items-center gap-3 px-4 py-3 rounded-lg border border-red-600 text-red-600 hover:bg-red-50 transition-colors">
                <FiLogOut size={20} />
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Profile Card */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Profile Information</h2>
                    <button className="btn-outline flex items-center gap-2">
                      <FiEdit2 size={18} />
                      Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Full Name</p>
                      <p className="font-semibold">Raj Kumar</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Email</p>
                      <p className="font-semibold">raj@example.com</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Phone</p>
                      <p className="font-semibold">+91 98765 43210</p>
                    </div>
                    <div>
                      <p className="text-gray-600">City</p>
                      <p className="font-semibold">Jaipur</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="card">
                    <p className="text-gray-600 text-sm">Total Orders</p>
                    <p className="text-3xl font-bold text-brand-primary">5</p>
                  </div>
                  <div className="card">
                    <p className="text-gray-600 text-sm">Total Spent</p>
                    <p className="text-3xl font-bold text-brand-primary">₹99,999</p>
                  </div>
                  <div className="card">
                    <p className="text-gray-600 text-sm">Loyalty Points</p>
                    <p className="text-3xl font-bold text-brand-primary">5000</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">My Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left py-3">Order ID</th>
                        <th className="text-left py-3">Date</th>
                        <th className="text-left py-3">Amount</th>
                        <th className="text-left py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userOrders.map((order) => (
                        <tr key={order.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 font-semibold">{order.id}</td>
                          <td className="py-3">{order.date}</td>
                          <td className="py-3 font-bold text-brand-primary">{order.amount}</td>
                          <td className="py-3">
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "invoices" && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">My Invoices</h2>
                <div className="space-y-3">
                  {userInvoices.map((invoice) => (
                    <div key={invoice.id} className="flex justify-between items-center border-b pb-3">
                      <div>
                        <p className="font-semibold">{invoice.id}</p>
                        <p className="text-sm text-gray-600">{invoice.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-bold">{invoice.amount}</p>
                        <button className="text-brand-primary hover:text-brand-secondary">
                          <FiDownload size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Account Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Change Password</label>
                    <button className="btn-primary">Update Password</button>
                  </div>
                  <div className="border-t pt-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Receive email notifications</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">Receive SMS notifications</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
