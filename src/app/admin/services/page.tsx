"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiSearch, FiEye, FiCheck, FiX } from "react-icons/fi";
import { useState } from "react";

export default function AdminServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const services = [
    {
      id: "#SRV-001",
      customer: "Raj Kumar",
      type: "Installation",
      address: "123, Main Road, Jaipur",
      status: "pending",
      date: "2026-04-20",
    },
    {
      id: "#SRV-002",
      customer: "Priya Sharma",
      type: "Repair",
      address: "456, Park Lane, Jaipur",
      status: "in-progress",
      date: "2026-04-19",
    },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Service Management</h1>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search services..."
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
                <th className="text-left px-6 py-3">Service ID</th>
                <th className="text-left px-6 py-3">Customer</th>
                <th className="text-left px-6 py-3">Type</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Date</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">{service.id}</td>
                  <td className="px-6 py-4">{service.customer}</td>
                  <td className="px-6 py-4">{service.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      service.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      service.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">{service.date}</td>
                  <td className="px-6 py-4 flex gap-2">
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
