const API_BASE_URL = 'http://localhost:8081/api';

export interface ApiError {
  message: string;
  [key: string]: string;
}

class ApiService {
  private getAuthToken(): string | null {
    return localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(email: string, password: string, name: string) {
    return this.request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify({ email, password, name }),
      }
    );
  }

  async login(email: string, password: string) {
    return this.request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
  }

  // Sweet endpoints
  async getSweets() {
    return this.request<Array<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>>('/sweets');
  }

  async searchSweets(params: {
    name?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }) {
    const queryParams = new URLSearchParams();
    if (params.name) queryParams.append('name', params.name);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice !== undefined) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice.toString());

    return this.request<Array<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>>(`/sweets/search?${queryParams.toString()}`);
  }

  async createSweet(sweet: {
    name: string;
    category: string;
    price: number;
    quantity: number;
    description?: string;
    imageUrl?: string;
  }) {
    return this.request<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>('/sweets', {
      method: 'POST',
      body: JSON.stringify(sweet),
    });
  }

  async updateSweet(id: string, sweet: {
    name: string;
    category: string;
    price: number;
    quantity: number;
    description?: string;
    imageUrl?: string;
  }) {
    return this.request<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>(`/sweets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(sweet),
    });
  }

  async deleteSweet(id: string) {
    return this.request<void>(`/sweets/${id}`, {
      method: 'DELETE',
    });
  }

  async purchaseSweet(id: string, quantity: number) {
    return this.request<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>(`/sweets/${id}/purchase`, {
      method: 'POST',
      body: JSON.stringify({ quantity }),
    });
  }

  async restockSweet(id: string, quantity: number) {
    return this.request<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
      description?: string;
      imageUrl?: string;
    }>(`/sweets/${id}/restock`, {
      method: 'POST',
      body: JSON.stringify({ quantity }),
    });
  }
}

export const apiService = new ApiService();

