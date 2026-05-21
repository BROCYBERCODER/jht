"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiBarChart2, FiDownload } from "react-icons/fi";

export default function AdminReportsPage() {
  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sales Report */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <FiBarChart2 /> Sales Report
              </h3>
              <button className="text-blue-600 hover:text-blue-700">
                <FiDownload size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Total Sales (This Month)</span>
                <span className="font-bold">₹5,45,000</span>
              </div>
              <div className="flex justify-between">
                <span>Total Sales (This Year)</span>
                <span className="font-bold">₹45,67,890</span>
              </div>
              <div className="flex justify-between">
                <span>Growth Rate</span>
                <span className="font-bold text-green-600">+12.5%</span>
              </div>
            </div>
          </div>

          {/* Customer Report */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <FiBarChart2 /> Customer Metrics
              </h3>
              <button className="text-blue-600 hover:text-blue-700">
                <FiDownload size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Total Customers</span>
                <span className="font-bold">856</span>
              </div>
              <div className="flex justify-between">
                <span>New Customers (This Month)</span>
                <span className="font-bold">42</span>
              </div>
              <div className="flex justify-between">
                <span>Customer Retention Rate</span>
                <span className="font-bold text-green-600">87%</span>
              </div>
            </div>
          </div>

          {/* Inventory Report */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <FiBarChart2 /> Inventory Status
              </h3>
              <button className="text-blue-600 hover:text-blue-700">
                <FiDownload size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Total Products</span>
                <span className="font-bold">45</span>
              </div>
              <div className="flex justify-between">
                <span>Low Stock Items</span>
                <span className="font-bold text-yellow-600">8</span>
              </div>
              <div className="flex justify-between">
                <span>Out of Stock</span>
                <span className="font-bold text-red-600">2</span>
              </div>
            </div>
          </div>

          {/* Order Report */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <FiBarChart2 /> Order Analytics
              </h3>
              <button className="text-blue-600 hover:text-blue-700">
                <FiDownload size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Total Orders</span>
                <span className="font-bold">1,245</span>
              </div>
              <div className="flex justify-between">
                <span>Completed Orders</span>
                <span className="font-bold text-green-600">1,189</span>
              </div>
              <div className="flex justify-between">
                <span>Pending Orders</span>
                <span className="font-bold text-yellow-600">56</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
