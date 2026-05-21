"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import { FiSave } from "react-icons/fi";
import { useState } from "react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    storeName: "JANNAT AIR SOLUTION",
    email: "jannatairsolution001@gmail.com",
    phone: "+91 8696777888",
    address: "B-1, B-2, Basement, Hotel Vijay Niwas, Sansar Chandra Road, Jaipur 302001",
    gst: "08AASF1792L1ZL",
    razorpayKey: "",
    razorpaySecret: "",
    maintenanceMode: false,
  });

  const handleChange = (field: string, value: any) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
    // In production: save to database
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">System Settings</h1>

        <div className="max-w-2xl">
          <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
            {/* Store Information */}
            <section className="border-b pb-6">
              <h2 className="text-xl font-bold mb-4">Store Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Store Name</label>
                  <input
                    type="text"
                    value={settings.storeName}
                    onChange={(e) => handleChange("storeName", e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Address</label>
                  <textarea
                    value={settings.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    rows={3}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">GST Number</label>
                  <input
                    type="text"
                    value={settings.gst}
                    onChange={(e) => handleChange("gst", e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </section>

            {/* Payment Settings */}
            <section className="border-b pb-6">
              <h2 className="text-xl font-bold mb-4">Payment Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Razorpay API Key</label>
                  <input
                    type="password"
                    placeholder="Enter Razorpay API Key"
                    value={settings.razorpayKey}
                    onChange={(e) => handleChange("razorpayKey", e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Razorpay Secret Key</label>
                  <input
                    type="password"
                    placeholder="Enter Razorpay Secret Key"
                    value={settings.razorpaySecret}
                    onChange={(e) => handleChange("razorpaySecret", e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </section>

            {/* System Settings */}
            <section className="pb-6">
              <h2 className="text-xl font-bold mb-4">System Settings</h2>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleChange("maintenanceMode", e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="font-medium">Enable Maintenance Mode</span>
              </label>
            </section>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="btn-primary flex items-center gap-2 w-full justify-center"
            >
              <FiSave size={20} />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
