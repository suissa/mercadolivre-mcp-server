import { MercadoLivreClient } from '../api/client.js';
import type { Shipment } from '../types.js';

export class ShipmentTools {
  constructor(private client: MercadoLivreClient) {}

  async getShipment(shipmentId: string): Promise<Shipment> {
    return this.client.get<Shipment>(`/shipments/${shipmentId}`);
  }

  async getItemShippingOptions(itemId: string): Promise<any> {
    return this.client.get(`/items/${itemId}/shipping_options`);
  }

  async getSiteShippingMethods(siteId: string): Promise<any[]> {
    return this.client.get<any[]>(`/sites/${siteId}/shipping_methods`);
  }

  async getUserShippingPreferences(userId: string): Promise<any> {
    return this.client.get(`/users/${userId}/shipping_preferences`);
  }

  async getOrderShipment(orderId: string): Promise<any> {
    return this.client.get(`/orders/${orderId}/shipments`);
  }

  async printShipmentLabel(shipmentIds: string[], format: 'pdf' | 'zpl2' = 'pdf'): Promise<any> {
    const params: any = {
      shipment_ids: shipmentIds.join(','),
    };

    if (format === 'pdf') {
      params.savePdf = 'Y';
    } else {
      params.response_type = 'zpl2';
    }

    return this.client.get('/shipment_labels', params);
  }

  async getShipmentTracking(shipmentId: string): Promise<any> {
    const shipment = await this.getShipment(shipmentId);
    return {
      tracking_number: shipment.tracking_number,
      status: shipment.status,
      substatus: shipment.substatus,
    };
  }
}
