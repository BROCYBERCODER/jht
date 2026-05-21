import axios, { AxiosError, AxiosInstance } from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

class ApiClient {
  private instance: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.instance = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
    this.loadToken();
  }

  private setupInterceptors() {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => response.data,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - redirect to login
          this.clearToken();
          typeof window !== "undefined" && (window.location.href = "/login");
        }
        return Promise.reject(error.response?.data || error.message);
      }
    );
  }

  private loadToken() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("authToken");
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("authToken", token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken");
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.instance.post("/auth/login", { email, password });
  }

  async register(data: any) {
    return this.instance.post("/auth/register", data);
  }

  async logout() {
    this.clearToken();
    return Promise.resolve();
  }

  // Products
  async getProducts(filters?: any) {
    return this.instance.get("/products", { params: filters });
  }

  async getProduct(id: string) {
    return this.instance.get(`/products/${id}`);
  }

  async createProduct(data: any) {
    return this.instance.post("/products", data);
  }

  async updateProduct(id: string, data: any) {
    return this.instance.put(`/products/${id}`, data);
  }

  async deleteProduct(id: string) {
    return this.instance.delete(`/products/${id}`);
  }

  // Orders
  async getOrders(filters?: any) {
    return this.instance.get("/orders", { params: filters });
  }

  async getOrder(id: string) {
    return this.instance.get(`/orders/${id}`);
  }

  async createOrder(data: any) {
    return this.instance.post("/orders", data);
  }

  async updateOrder(id: string, data: any) {
    return this.instance.put(`/orders/${id}`, data);
  }

  async getMyOrders() {
    return this.instance.get("/orders/my-orders");
  }

  // Quotes
  async getQuotes(filters?: any) {
    return this.instance.get("/quotes", { params: filters });
  }

  async getQuote(id: string) {
    return this.instance.get(`/quotes/${id}`);
  }

  async createQuote(data: any) {
    return this.instance.post("/quotes", data);
  }

  async updateQuote(id: string, data: any) {
    return this.instance.put(`/quotes/${id}`, data);
  }

  async convertQuoteToOrder(quoteId: string) {
    return this.instance.post(`/quotes/${quoteId}/convert`);
  }

  // Services
  async getServices(filters?: any) {
    return this.instance.get("/services", { params: filters });
  }

  async bookService(data: any) {
    return this.instance.post("/services/book", data);
  }

  async getMyServiceBookings() {
    return this.instance.get("/services/my-bookings");
  }

  async getServiceBooking(id: string) {
    return this.instance.get(`/services/${id}`);
  }

  // Invoices
  async getInvoice(id: string) {
    return this.instance.get(`/invoices/${id}`);
  }

  async downloadInvoice(id: string) {
    return this.instance.get(`/invoices/${id}/download`, {
      responseType: "blob",
    });
  }

  // User profile
  async getProfile() {
    return this.instance.get("/profile");
  }

  async updateProfile(data: any) {
    return this.instance.put("/profile", data);
  }

  // Cart
  async getCart() {
    return this.instance.get("/cart");
  }

  async addToCart(productId: string, quantity: number) {
    return this.instance.post("/cart/add", { productId, quantity });
  }

  async removeFromCart(productId: string) {
    return this.instance.delete(`/cart/${productId}`);
  }

  // Support tickets
  async createTicket(data: any) {
    return this.instance.post("/support", data);
  }

  async getTicket(id: string) {
    return this.instance.get(`/support/${id}`);
  }

  async getMyTickets() {
    return this.instance.get("/support/my-tickets");
  }

  async addTicketMessage(ticketId: string, message: string) {
    return this.instance.post(`/support/${ticketId}/messages`, { message });
  }
}

export const apiClient = new ApiClient();
export default apiClient;
