import { WebSocketServer, WebSocket } from 'ws';
import { MercadoLivreClient } from '../api/client.js';
import { ProductTools, OrderTools, QuestionTools, ShipmentTools, MetricsTools } from '../tools/index.js';
import type { AuthConfig } from '../types.js';

interface WSMessage {
  id: string;
  method: string;
  params: Record<string, any>;
}

interface WSResponse {
  id: string;
  result?: any;
  error?: string;
}

export class WebSocketMCPServer {
  private wss: WebSocketServer;
  private client: MercadoLivreClient;
  private productTools: ProductTools;
  private orderTools: OrderTools;
  private questionTools: QuestionTools;
  private shipmentTools: ShipmentTools;
  private metricsTools: MetricsTools;
  private port: number;

  constructor(auth: AuthConfig, port: number = 3001) {
    this.port = port;
    this.wss = new WebSocketServer({ port: this.port });

    this.client = new MercadoLivreClient(auth);
    this.productTools = new ProductTools(this.client);
    this.orderTools = new OrderTools(this.client);
    this.questionTools = new QuestionTools(this.client);
    this.shipmentTools = new ShipmentTools(this.client);
    this.metricsTools = new MetricsTools(this.client);

    this.setupHandlers();
  }

  private setupHandlers() {
    this.wss.on('connection', (ws: WebSocket) => {
      console.log('Cliente WebSocket conectado');

      ws.on('message', async (data: Buffer) => {
        try {
          const message: WSMessage = JSON.parse(data.toString());
          const response = await this.handleMessage(message);
          ws.send(JSON.stringify(response));
        } catch (error: any) {
          ws.send(JSON.stringify({
            id: 'error',
            error: error.message,
          }));
        }
      });

      ws.on('close', () => {
        console.log('Cliente WebSocket desconectado');
      });

      // Enviar mensagem de boas-vindas
      ws.send(JSON.stringify({
        type: 'welcome',
        message: 'Conectado ao MCP Server do Mercado Livre',
      }));
    });
  }

  private async handleMessage(message: WSMessage): Promise<WSResponse> {
    const { id, method, params } = message;

    try {
      let result: any;

      switch (method) {
        // Produtos
        case 'search_products':
          result = await this.productTools.searchProducts(params.query, params.limit);
          break;
        case 'get_product':
          result = await this.productTools.getProduct(params.itemId);
          break;
        case 'get_user_products':
          result = await this.productTools.getUserProducts(params.userId, params.status);
          break;
        case 'create_product':
          result = await this.productTools.createProduct(params.data);
          break;
        case 'update_product':
          result = await this.productTools.updateProduct(params.itemId, params.data);
          break;
        case 'update_stock':
          result = await this.productTools.updateStock(params.itemId, params.quantity);
          break;
        case 'update_price':
          result = await this.productTools.updatePrice(params.itemId, params.price);
          break;
        case 'pause_product':
          result = await this.productTools.pauseProduct(params.itemId);
          break;
        case 'activate_product':
          result = await this.productTools.activateProduct(params.itemId);
          break;

        // Pedidos
        case 'get_seller_orders':
          result = await this.orderTools.getSellerOrders(params.sellerId, {
            status: params.status,
            offset: params.offset,
            limit: params.limit,
          });
          break;
        case 'get_order':
          result = await this.orderTools.getOrder(params.orderId);
          break;

        // Perguntas
        case 'get_received_questions':
          result = await this.questionTools.getReceivedQuestions({
            status: params.status,
            offset: params.offset,
            limit: params.limit,
          });
          break;
        case 'answer_question':
          result = await this.questionTools.answerQuestion(params.questionId, params.text);
          break;

        // Envios
        case 'get_shipment':
          result = await this.shipmentTools.getShipment(params.shipmentId);
          break;
        case 'print_shipment_label':
          result = await this.shipmentTools.printShipmentLabel(params.shipmentIds, params.format);
          break;

        // Métricas
        case 'get_user_visits':
          result = await this.metricsTools.getUserItemVisits(
            params.userId,
            params.dateFrom,
            params.dateTo
          );
          break;

        default:
          throw new Error(`Método desconhecido: ${method}`);
      }

      return { id, result };
    } catch (error: any) {
      return { id, error: error.message };
    }
  }

  async start() {
    console.log(`MCP Server (WebSocket) rodando na porta ${this.port}`);
  }

  broadcast(data: any) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  }
}
