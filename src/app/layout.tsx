import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "JANNAT AIR SOLUTION - AC Systems & Services",
  description: "Premium air conditioning systems, spare parts, and professional installation services across Jaipur",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-light">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
