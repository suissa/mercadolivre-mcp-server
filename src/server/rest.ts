import express, { Express, Request, Response } from 'express';
import { MercadoLivreClient } from '../api/client.js';
import { ProductTools, OrderTools, QuestionTools, ShipmentTools, MetricsTools } from '../tools/index.js';
import type { AuthConfig } from '../types.js';

export class RestMCPServer {
  private app: Express;
  private client: MercadoLivreClient;
  private productTools: ProductTools;
  private orderTools: OrderTools;
  private questionTools: QuestionTools;
  private shipmentTools: ShipmentTools;
  private metricsTools: MetricsTools;
  private port: number;

  constructor(auth: AuthConfig, port: number = 3000) {
    this.port = port;
    this.app = express();
    this.app.use(express.json());

    this.client = new MercadoLivreClient(auth);
    this.productTools = new ProductTools(this.client);
    this.orderTools = new OrderTools(this.client);
    this.questionTools = new QuestionTools(this.client);
    this.shipmentTools = new ShipmentTools(this.client);
    this.metricsTools = new MetricsTools(this.client);

    this.setupRoutes();
  }

  private setupRoutes() {
    // Health check
    this.app.get('/health', (req: Request, res: Response) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Produtos
    this.app.get('/products/search', async (req: Request, res: Response) => {
      try {
        const { query, limit } = req.query;
        const result = await this.productTools.searchProducts(
          query as string,
          limit ? parseInt(limit as string) : 50
        );
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.get('/products/:itemId', async (req: Request, res: Response) => {
      try {
        const result = await this.productTools.getProduct(req.params.itemId);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.get('/users/:userId/products', async (req: Request, res: Response) => {
      try {
        const { status } = req.query;
        const result = await this.productTools.getUserProducts(
          req.params.userId,
          status as string
        );
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.post('/products', async (req: Request, res: Response) => {
      try {
        const result = await this.productTools.createProduct(req.body);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.put('/products/:itemId', async (req: Request, res: Response) => {
      try {
        const result = await this.productTools.updateProduct(req.params.itemId, req.body);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.put('/products/:itemId/stock', async (req: Request, res: Response) => {
      try {
        const { quantity } = req.body;
        const result = await this.productTools.updateStock(req.params.itemId, quantity);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.put('/products/:itemId/price', async (req: Request, res: Response) => {
      try {
        const { price } = req.body;
        const result = await this.productTools.updatePrice(req.params.itemId, price);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.post('/products/:itemId/pause', async (req: Request, res: Response) => {
      try {
        const result = await this.productTools.pauseProduct(req.params.itemId);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.post('/products/:itemId/activate', async (req: Request, res: Response) => {
      try {
        const result = await this.productTools.activateProduct(req.params.itemId);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    // Pedidos
    this.app.get('/sellers/:sellerId/orders', async (req: Request, res: Response) => {
      try {
        const { status, offset, limit } = req.query;
        const result = await this.orderTools.getSellerOrders(req.params.sellerId, {
          status: status as string,
          offset: offset ? parseInt(offset as string) : undefined,
          limit: limit ? parseInt(limit as string) : undefined,
        });
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.get('/orders/:orderId', async (req: Request, res: Response) => {
      try {
        const result = await this.orderTools.getOrder(req.params.orderId);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    // Perguntas
    this.app.get('/questions/received', async (req: Request, res: Response) => {
      try {
        const { status, offset, limit } = req.query;
        const result = await this.questionTools.getReceivedQuestions({
          status: status as string,
          offset: offset ? parseInt(offset as string) : undefined,
          limit: limit ? parseInt(limit as string) : undefined,
        });
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.post('/questions/:questionId/answer', async (req: Request, res: Response) => {
      try {
        const { text } = req.body;
        const result = await this.questionTools.answerQuestion(req.params.questionId, text);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    // Envios
    this.app.get('/shipments/:shipmentId', async (req: Request, res: Response) => {
      try {
        const result = await this.shipmentTools.getShipment(req.params.shipmentId);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    this.app.post('/shipments/labels', async (req: Request, res: Response) => {
      try {
        const { shipmentIds, format } = req.body;
        const result = await this.shipmentTools.printShipmentLabel(shipmentIds, format);
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });

    // Métricas
    this.app.get('/users/:userId/visits', async (req: Request, res: Response) => {
      try {
        const { dateFrom, dateTo } = req.query;
        const result = await this.metricsTools.getUserItemVisits(
          req.params.userId,
          dateFrom as string,
          dateTo as string
        );
        res.json(result);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    });
  }

  async start() {
    this.app.listen(this.port, () => {
      console.log(`MCP Server (REST) rodando na porta ${this.port}`);
    });
  }
}
