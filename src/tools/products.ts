import { MercadoLivreClient } from '../api/client.js';
import type { Product } from '../types.js';

export class ProductTools {
  constructor(private client: MercadoLivreClient) {}

  async searchProducts(query: string, limit: number = 50): Promise<Product[]> {
    const response = await this.client.get<any>('/sites/MLB/search', {
      q: query,
      limit,
    });
    return response.results;
  }

  async getProduct(itemId: string): Promise<Product> {
    return this.client.get<Product>(`/items/${itemId}`);
  }

  async getUserProducts(userId: string, status?: string): Promise<Product[]> {
    const params: any = { offset: 0, limit: 50 };
    if (status) params.status = status;
    
    const response = await this.client.get<any>(`/users/${userId}/items/search`, params);
    return response.results;
  }

  async createProduct(data: Partial<Product>): Promise<Product> {
    return this.client.post<Product>('/items', data);
  }

  async updateProduct(itemId: string, data: Partial<Product>): Promise<Product> {
    return this.client.put<Product>(`/items/${itemId}`, data);
  }

  async deleteProduct(itemId: string): Promise<void> {
    await this.client.put(`/items/${itemId}`, { status: 'closed' });
  }

  async updateStock(itemId: string, quantity: number): Promise<Product> {
    return this.client.put<Product>(`/items/${itemId}`, {
      available_quantity: quantity,
    });
  }

  async updatePrice(itemId: string, price: number): Promise<Product> {
    return this.client.put<Product>(`/items/${itemId}`, {
      price,
    });
  }

  async pauseProduct(itemId: string): Promise<Product> {
    return this.client.put<Product>(`/items/${itemId}`, {
      status: 'paused',
    });
  }

  async activateProduct(itemId: string): Promise<Product> {
    return this.client.put<Product>(`/items/${itemId}`, {
      status: 'active',
    });
  }
}
