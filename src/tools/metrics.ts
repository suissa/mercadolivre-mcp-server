import { MercadoLivreClient } from '../api/client.js';
import type { Metrics } from '../types.js';

export class MetricsTools {
  constructor(private client: MercadoLivreClient) {}

  async getUserItemVisits(userId: string, dateFrom: string, dateTo: string): Promise<Metrics> {
    return this.client.get<Metrics>(`/users/${userId}/items_visits`, {
      date_from: dateFrom,
      date_to: dateTo,
    });
  }

  async getUserItemVisitsTimeWindow(userId: string, last: number, unit: 'hour' | 'day' | 'week'): Promise<any> {
    return this.client.get(`/users/${userId}/items_visits/time_window`, {
      last,
      unit,
    });
  }

  async getItemVisits(itemId: string, dateFrom: string, dateTo: string): Promise<any> {
    return this.client.get(`/items/${itemId}/visits`, {
      date_from: dateFrom,
      date_to: dateTo,
    });
  }

  async getItemVisitsTimeWindow(itemId: string, last: number, unit: 'hour' | 'day' | 'week'): Promise<any> {
    return this.client.get(`/items/${itemId}/visits/time_window`, {
      last,
      unit,
    });
  }

  async getMultipleItemsVisits(itemIds: string[], dateFrom: string, dateTo: string): Promise<any[]> {
    return this.client.get<any[]>('/items/visits', {
      ids: itemIds.join(','),
      date_from: dateFrom,
      date_to: dateTo,
    });
  }

  async getUserQuestions(userId: string, dateFrom: string, dateTo: string): Promise<any> {
    return this.client.get(`/users/${userId}/contacts/questions`, {
      date_from: dateFrom,
      date_to: dateTo,
    });
  }

  async getUserQuestionsTimeWindow(userId: string, last: number, unit: 'hour' | 'day'): Promise<any> {
    return this.client.get(`/users/${userId}/contacts/questions/time_window`, {
      last,
      unit,
    });
  }

  async getUserPhoneViews(userId: string, dateFrom: string, dateTo: string): Promise<any> {
    return this.client.get(`/users/${userId}/contacts/phone_views`, {
      date_from: dateFrom,
      date_to: dateTo,
    });
  }

  async getUserPhoneViewsTimeWindow(userId: string, last: number, unit: 'hour' | 'day'): Promise<any> {
    return this.client.get(`/users/${userId}/contacts/phone_views/time_window`, {
      last,
      unit,
    });
  }
}
