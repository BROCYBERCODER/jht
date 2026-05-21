"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiSearch, FiCheck, FiX, FiEye } from "react-icons/fi";
import { useState } from "react";

export default function AdminQuotesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const quotes = [
    {
      id: "#QT-001",
      company: "ABC Manufacturing",
      contact: "John Doe",
      amount: "₹2,50,000",
      status: "pending",
      date: "2026-04-19",
    },
    {
      id: "#QT-002",
      company: "XYZ Corp",
      contact: "Jane Smith",
      amount: "₹1,80,000",
      status: "quoted",
      date: "2026-04-18",
    },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Quote Management</h1>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search quotes..."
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
                <th className="text-left px-6 py-3">Quote ID</th>
                <th className="text-left px-6 py-3">Company</th>
                <th className="text-left px-6 py-3">Contact</th>
                <th className="text-left px-6 py-3">Amount</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Date</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">{quote.id}</td>
                  <td className="px-6 py-4">{quote.company}</td>
                  <td className="px-6 py-4">{quote.contact}</td>
                  <td className="px-6 py-4 font-bold text-brand-primary">{quote.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      quote.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{quote.date}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="View">
                      <FiEye size={18} />
                    </button>
                    <button className="p-2 text-green-600 hover:bg-green-50 rounded" title="Approve">
                      <FiCheck size={18} />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded" title="Reject">
                      <FiX size={18} />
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
