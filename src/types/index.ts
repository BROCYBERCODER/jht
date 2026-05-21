// Database Models and Types for JANNAT AIR SOLUTION

export type UserRole = "customer" | "admin" | "staff" | "technician";

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  addresses: Address[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number;
  categoryId: string;
  brandId: string;
  image: string;
  images: string[];
  specifications: Record<string, string>;
  inStock: boolean;
  quantity: number;
  warranty: string;
  rating: number;
  reviews: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
  addedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  gst: number;
  shippingCost: number;
  finalAmount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  paymentId?: string;
  shippingAddress: Address;
  invoice?: Invoice;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Quote {
  id: string;
  userId?: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  products: QuoteItem[];
  quantity: number;
  requirements: string;
  budget?: number;
  status: "pending" | "quoted" | "approved" | "converted" | "rejected";
  quotedPrice?: number;
  validTill?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QuoteItem {
  productId: string;
  productName: string;
  quantity: number;
  specifications?: string;
}

export interface ServiceBooking {
  id: string;
  userId: string;
  serviceType: "installation" | "repair" | "maintenance" | "amc" | "emergency";
  address: Address;
  description: string;
  preferredDate: Date;
  preferredTime: string;
  status: "pending" | "assigned" | "in-progress" | "completed" | "cancelled";
  technicianId?: string;
  notes?: string;
  invoice?: Invoice;
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId?: string;
  serviceBookingId?: string;
  amount: number;
  gst: number;
  totalAmount: number;
  issueDate: Date;
  dueDate: Date;
  status: "draft" | "issued" | "paid" | "overdue";
  pdfUrl?: string;
}

export interface AMCPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  frequency: "monthly" | "quarterly" | "yearly";
  duration: number; // in months
  coverage: string[];
  benefits: string[];
}

export interface AMCSubscription {
  id: string;
  userId: string;
  planId: string;
  startDate: Date;
  endDate: Date;
  status: "active" | "expired" | "cancelled";
  autoRenew: boolean;
}

export interface SupportTicket {
  id: string;
  userId: string;
  orderId?: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in-progress" | "resolved" | "closed";
  messages: TicketMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  message: string;
  attachments?: string[];
  createdAt: Date;
}

export interface Dashboard {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  pendingQuotes: number;
  pendingServiceBookings: number;
  lowStockProducts: Product[];
  recentOrders: Order[];
  recentQuotes: Quote[];
  monthlyRevenue: { month: string; amount: number }[];
  topProducts: { id: string; name: string; sales: number }[];
  topCustomers: { id: string; name: string; totalSpent: number }[];
}
