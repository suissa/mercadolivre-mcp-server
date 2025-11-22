import { MercadoLivreClient } from '../api/client.js';
import type { Order } from '../types.js';

export class OrderTools {
  constructor(private client: MercadoLivreClient) {}

  async getSellerOrders(sellerId: string, filters?: {
    status?: string;
    offset?: number;
    limit?: number;
  }): Promise<Order[]> {
    const params = {
      seller: sellerId,
      offset: filters?.offset || 0,
      limit: filters?.limit || 50,
      ...(filters?.status && { 'order.status': filters.status }),
    };

    const response = await this.client.get<any>('/orders/search', params);
    return response.results;
  }

  async getBuyerOrders(buyerId: string, filters?: {
    offset?: number;
    limit?: number;
  }): Promise<Order[]> {
    const params = {
      buyer: buyerId,
      offset: filters?.offset || 0,
      limit: filters?.limit || 50,
    };

    const response = await this.client.get<any>('/orders/search', params);
    return response.results;
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.client.get<Order>(`/orders/${orderId}`);
  }

  async searchOrder(sellerId: string, orderId: string): Promise<Order[]> {
    const response = await this.client.get<any>('/orders/search', {
      seller: sellerId,
      q: orderId,
    });
    return response.results;
  }

  async getOrderShipment(orderId: string): Promise<any> {
    return this.client.get(`/orders/${orderId}/shipments`);
  }

  async getOrdersByDateRange(sellerId: string, dateFrom: string, dateTo: string): Promise<Order[]> {
    const response = await this.client.get<any>('/orders/search', {
      seller: sellerId,
      'order.date_created.from': dateFrom,
      'order.date_created.to': dateTo,
    });
    return response.results;
  }

  async getOrdersByStatus(sellerId: string, status: string): Promise<Order[]> {
    return this.getSellerOrders(sellerId, { status });
  }
}
