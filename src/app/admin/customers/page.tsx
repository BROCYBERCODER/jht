"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiSearch, FiEye, FiPhone, FiMail } from "react-icons/fi";
import { useState } from "react";

export default function AdminCustomersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const customers = [
    {
      id: "CUST-001",
      name: "Raj Kumar",
      email: "raj@example.com",
      phone: "+91 98765 43210",
      joined: "2025-06-15",
      totalOrders: 5,
      totalSpent: "₹99,999",
      status: "active",
    },
    {
      id: "CUST-002",
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "+91 87654 32109",
      joined: "2025-08-20",
      totalOrders: 3,
      totalSpent: "₹45,600",
      status: "active",
    },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Customer Management</h1>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-6 py-3">Customer ID</th>
                <th className="text-left px-6 py-3">Name</th>
                <th className="text-left px-6 py-3">Contact</th>
                <th className="text-left px-6 py-3">Joined</th>
                <th className="text-left px-6 py-3">Orders</th>
                <th className="text-left px-6 py-3">Total Spent</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">{customer.id}</td>
                  <td className="px-6 py-4">{customer.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 text-gray-600 text-xs">
                      <a href={`mailto:${customer.email}`} className="hover:text-brand-primary flex items-center gap-1">
                        <FiMail size={14} /> Email
                      </a>
                      <a href={`tel:${customer.phone}`} className="hover:text-brand-primary flex items-center gap-1">
                        <FiPhone size={14} /> Call
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{customer.joined}</td>
                  <td className="px-6 py-4">{customer.totalOrders}</td>
                  <td className="px-6 py-4 font-bold text-brand-primary">{customer.totalSpent}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                      <FiEye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
