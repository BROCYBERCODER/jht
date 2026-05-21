"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiTrendingUp, FiShoppingCart, FiUsers, FiFileText, FiPackage, FiAlertCircle } from "react-icons/fi";

export default function AdminDashboard() {
  // Mock data - will be replaced with API calls
  const stats = [
    {
      icon: FiTrendingUp,
      label: "Total Revenue",
      value: "₹25,49,500",
      change: "+12.5%",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: FiShoppingCart,
      label: "Total Orders",
      value: "1,245",
      change: "+8.2%",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: FiUsers,
      label: "Total Customers",
      value: "856",
      change: "+5.3%",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: FiFileText,
      label: "Pending Quotes",
      value: "34",
      change: "+2",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const recentOrders = [
    { id: "#ORD-001", customer: "Raj Kumar", amount: "₹28,999", status: "Delivered", date: "2026-04-19" },
    { id: "#ORD-002", customer: "Priya Sharma", amount: "₹15,500", status: "Shipped", date: "2026-04-18" },
    { id: "#ORD-003", customer: "Vikram Singh", amount: "₹42,300", status: "Pending", date: "2026-04-18" },
  ];

  const lowStockProducts = [
    { name: "AC Filter Pack", stock: 5, sku: "ACFP-001" },
    { name: "Compressor Unit", stock: 3, sku: "COMP-001" },
    { name: "Installation Kit", stock: 8, sku: "KIT-001" },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-lg p-6 shadow-sm">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-gray-600 text-sm font-medium">{stat.label}</h3>
                <div className="mt-2 flex justify-between items-end">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr>
                    <th className="text-left py-2">Order ID</th>
                    <th className="text-left py-2">Customer</th>
                    <th className="text-left py-2">Amount</th>
                    <th className="text-left py-2">Status</th>
                    <th className="text-left py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 font-semibold">{order.id}</td>
                      <td className="py-3">{order.customer}</td>
                      <td className="py-3 font-semibold text-brand-primary">{order.amount}</td>
                      <td className="py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status === "Shipped"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <FiAlertCircle className="text-orange-600" size={20} />
              <h2 className="text-lg font-bold">Low Stock Alert</h2>
            </div>
            <div className="space-y-3">
              {lowStockProducts.map((product, idx) => (
                <div key={idx} className="border-l-4 border-orange-600 pl-3 py-2">
                  <p className="font-semibold text-sm">{product.name}</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-600">{product.sku}</span>
                    <span className="text-sm font-bold text-orange-600">{product.stock} units</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Revenue Chart Placeholder */}
        <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Monthly Revenue</h2>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-400">Chart placeholder - Connect to backend data</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
