import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = this.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.removeToken();
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  }

  setToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  removeToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  // Auth
  async register(data: any) {
    const response = await this.client.post('/auth/register', data);
    return response.data;
  }

  async login(data: any) {
    const response = await this.client.post('/auth/login', data);
    if (response.data.data.token) {
      this.setToken(response.data.data.token);
    }
    return response.data;
  }

  async getProfile() {
    const response = await this.client.get('/auth/profile');
    return response.data;
  }

  async updateProfile(data: any) {
    const response = await this.client.put('/auth/profile', data);
    return response.data;
  }

  // Products
  async getProducts(params?: any) {
    const response = await this.client.get('/products', { params });
    return response.data;
  }

  async getProduct(id: string) {
    const response = await this.client.get(`/products/${id}`);
    return response.data;
  }

  async getFeaturedProducts(type: string, limit = 10) {
    const response = await this.client.get('/products/featured', {
      params: { type, limit },
    });
    return response.data;
  }

  async createProduct(data: any) {
    const response = await this.client.post('/products', data);
    return response.data;
  }

  async updateProduct(id: string, data: any) {
    const response = await this.client.put(`/products/${id}`, data);
    return response.data;
  }

  async deleteProduct(id: string) {
    const response = await this.client.delete(`/products/${id}`);
    return response.data;
  }

  async bulkUpdateProducts(data: any) {
    const response = await this.client.post('/products/bulk-update', data);
    return response.data;
  }

  // Categories
  async getCategories(includeInactive = false) {
    const response = await this.client.get('/categories', {
      params: { includeInactive },
    });
    return response.data;
  }

  async getCategory(id: string) {
    const response = await this.client.get(`/categories/${id}`);
    return response.data;
  }

  async createCategory(data: any) {
    const response = await this.client.post('/categories', data);
    return response.data;
  }

  async updateCategory(id: string, data: any) {
    const response = await this.client.put(`/categories/${id}`, data);
    return response.data;
  }

  async deleteCategory(id: string) {
    const response = await this.client.delete(`/categories/${id}`);
    return response.data;
  }

  // Cart
  async getCart() {
    const response = await this.client.get('/cart');
    return response.data;
  }

  async addToCart(productId: string, quantity: number) {
    const response = await this.client.post('/cart/add', {
      productId,
      quantity,
    });
    return response.data;
  }

  async updateCartItem(productId: string, quantity: number) {
    const response = await this.client.put('/cart/update', {
      productId,
      quantity,
    });
    return response.data;
  }

  async removeFromCart(productId: string) {
    const response = await this.client.delete(`/cart/remove/${productId}`);
    return response.data;
  }

  async clearCart() {
    const response = await this.client.delete('/cart/clear');
    return response.data;
  }

  // Orders
  async createOrder(data: any) {
    const response = await this.client.post('/orders', data);
    return response.data;
  }

  async getOrders(params?: any) {
    const response = await this.client.get('/orders', { params });
    return response.data;
  }

  async getOrder(id: string) {
    const response = await this.client.get(`/orders/${id}`);
    return response.data;
  }

  async getAllOrders(params?: any) {
    const response = await this.client.get('/orders/admin/all', { params });
    return response.data;
  }

  async updateOrderStatus(id: string, orderStatus: string) {
    const response = await this.client.put(`/orders/${id}/status`, {
      orderStatus,
    });
    return response.data;
  }

  // Reviews
  async getProductReviews(productId: string, params?: any) {
    const response = await this.client.get(`/reviews/product/${productId}`, {
      params,
    });
    return response.data;
  }

  async createReview(data: any) {
    const response = await this.client.post('/reviews', data);
    return response.data;
  }

  async updateReview(id: string, data: any) {
    const response = await this.client.put(`/reviews/${id}`, data);
    return response.data;
  }

  async deleteReview(id: string) {
    const response = await this.client.delete(`/reviews/${id}`);
    return response.data;
  }

  // Admin
  async getDashboardStats() {
    const response = await this.client.get('/admin/dashboard');
    return response.data;
  }

  async getCustomers(params?: any) {
    const response = await this.client.get('/admin/customers', { params });
    return response.data;
  }

  async getCustomerById(id: string) {
    const response = await this.client.get(`/admin/customers/${id}`);
    return response.data;
  }
}

export const api = new ApiClient();

