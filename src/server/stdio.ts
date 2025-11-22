import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { MercadoLivreClient } from '../api/client.js';
import { ProductTools, OrderTools, QuestionTools, ShipmentTools, MetricsTools } from '../tools/index.js';
import type { AuthConfig } from '../types.js';

export class StdioMCPServer {
  private server: Server;
  private client: MercadoLivreClient;
  private productTools: ProductTools;
  private orderTools: OrderTools;
  private questionTools: QuestionTools;
  private shipmentTools: ShipmentTools;
  private metricsTools: MetricsTools;

  constructor(auth: AuthConfig) {
    this.client = new MercadoLivreClient(auth);
    this.productTools = new ProductTools(this.client);
    this.orderTools = new OrderTools(this.client);
    this.questionTools = new QuestionTools(this.client);
    this.shipmentTools = new ShipmentTools(this.client);
    this.metricsTools = new MetricsTools(this.client);

    this.server = new Server(
      {
        name: 'mercadolivre-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers() {
    // Listar ferramentas disponíveis
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        // Produtos
        {
          name: 'search_products',
          description: 'Buscar produtos no Mercado Livre',
          inputSchema: {
            type: 'object',
            properties: {
              query: { type: 'string', description: 'Termo de busca' },
              limit: { type: 'number', description: 'Limite de resultados', default: 50 },
            },
            required: ['query'],
          },
        },
        {
          name: 'get_product',
          description: 'Obter detalhes de um produto específico',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
            },
            required: ['itemId'],
          },
        },
        {
          name: 'get_user_products',
          description: 'Listar produtos de um usuário',
          inputSchema: {
            type: 'object',
            properties: {
              userId: { type: 'string', description: 'ID do usuário' },
              status: { type: 'string', description: 'Status dos produtos (active, paused, closed)' },
            },
            required: ['userId'],
          },
        },
        {
          name: 'create_product',
          description: 'Criar um novo produto',
          inputSchema: {
            type: 'object',
            properties: {
              data: { type: 'object', description: 'Dados do produto' },
            },
            required: ['data'],
          },
        },
        {
          name: 'update_product',
          description: 'Atualizar um produto existente',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
              data: { type: 'object', description: 'Dados a atualizar' },
            },
            required: ['itemId', 'data'],
          },
        },
        {
          name: 'update_stock',
          description: 'Atualizar estoque de um produto',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
              quantity: { type: 'number', description: 'Nova quantidade' },
            },
            required: ['itemId', 'quantity'],
          },
        },
        {
          name: 'update_price',
          description: 'Atualizar preço de um produto',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
              price: { type: 'number', description: 'Novo preço' },
            },
            required: ['itemId', 'price'],
          },
        },
        {
          name: 'pause_product',
          description: 'Pausar um produto',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
            },
            required: ['itemId'],
          },
        },
        {
          name: 'activate_product',
          description: 'Ativar um produto pausado',
          inputSchema: {
            type: 'object',
            properties: {
              itemId: { type: 'string', description: 'ID do produto' },
            },
            required: ['itemId'],
          },
        },
        // Pedidos
        {
          name: 'get_seller_orders',
          description: 'Obter pedidos de um vendedor',
          inputSchema: {
            type: 'object',
            properties: {
              sellerId: { type: 'string', description: 'ID do vendedor' },
              status: { type: 'string', description: 'Filtrar por status' },
              offset: { type: 'number', description: 'Offset para paginação' },
              limit: { type: 'number', description: 'Limite de resultados' },
            },
            required: ['sellerId'],
          },
        },
        {
          name: 'get_order',
          description: 'Obter detalhes de um pedido específico',
          inputSchema: {
            type: 'object',
            properties: {
              orderId: { type: 'string', description: 'ID do pedido' },
            },
            required: ['orderId'],
          },
        },
        // Perguntas
        {
          name: 'get_received_questions',
          description: 'Obter perguntas recebidas',
          inputSchema: {
            type: 'object',
            properties: {
              status: { type: 'string', description: 'Filtrar por status (ANSWERED, UNANSWERED)' },
              offset: { type: 'number' },
              limit: { type: 'number' },
            },
          },
        },
        {
          name: 'answer_question',
          description: 'Responder uma pergunta',
          inputSchema: {
            type: 'object',
            properties: {
              questionId: { type: 'string', description: 'ID da pergunta' },
              text: { type: 'string', description: 'Texto da resposta' },
            },
            required: ['questionId', 'text'],
          },
        },
        // Envios
        {
          name: 'get_shipment',
          description: 'Obter detalhes de um envio',
          inputSchema: {
            type: 'object',
            properties: {
              shipmentId: { type: 'string', description: 'ID do envio' },
            },
            required: ['shipmentId'],
          },
        },
        {
          name: 'print_shipment_label',
          description: 'Gerar etiqueta de envio',
          inputSchema: {
            type: 'object',
            properties: {
              shipmentIds: { type: 'array', items: { type: 'string' }, description: 'IDs dos envios' },
              format: { type: 'string', enum: ['pdf', 'zpl2'], description: 'Formato da etiqueta' },
            },
            required: ['shipmentIds'],
          },
        },
        // Métricas
        {
          name: 'get_user_visits',
          description: 'Obter visitas de produtos do usuário',
          inputSchema: {
            type: 'object',
            properties: {
              userId: { type: 'string', description: 'ID do usuário' },
              dateFrom: { type: 'string', description: 'Data inicial (ISO)' },
              dateTo: { type: 'string', description: 'Data final (ISO)' },
            },
            required: ['userId', 'dateFrom', 'dateTo'],
          },
        },
      ],
    }));

    // Executar ferramentas
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: toolArgs } = request.params;
      const args = toolArgs as any;

      try {
        let result: any;

        switch (name) {
          // Produtos
          case 'search_products':
            result = await this.productTools.searchProducts(args.query, args.limit);
            break;
          case 'get_product':
            result = await this.productTools.getProduct(args.itemId);
            break;
          case 'get_user_products':
            result = await this.productTools.getUserProducts(args.userId, args.status);
            break;
          case 'create_product':
            result = await this.productTools.createProduct(args.data);
            break;
          case 'update_product':
            result = await this.productTools.updateProduct(args.itemId, args.data);
            break;
          case 'update_stock':
            result = await this.productTools.updateStock(args.itemId, args.quantity);
            break;
          case 'update_price':
            result = await this.productTools.updatePrice(args.itemId, args.price);
            break;
          case 'pause_product':
            result = await this.productTools.pauseProduct(args.itemId);
            break;
          case 'activate_product':
            result = await this.productTools.activateProduct(args.itemId);
            break;

          // Pedidos
          case 'get_seller_orders':
            result = await this.orderTools.getSellerOrders(args.sellerId, {
              status: args.status,
              offset: args.offset,
              limit: args.limit,
            });
            break;
          case 'get_order':
            result = await this.orderTools.getOrder(args.orderId);
            break;

          // Perguntas
          case 'get_received_questions':
            result = await this.questionTools.getReceivedQuestions({
              status: args.status,
              offset: args.offset,
              limit: args.limit,
            });
            break;
          case 'answer_question':
            result = await this.questionTools.answerQuestion(args.questionId, args.text);
            break;

          // Envios
          case 'get_shipment':
            result = await this.shipmentTools.getShipment(args.shipmentId);
            break;
          case 'print_shipment_label':
            result = await this.shipmentTools.printShipmentLabel(args.shipmentIds, args.format);
            break;

          // Métricas
          case 'get_user_visits':
            result = await this.metricsTools.getUserItemVisits(args.userId, args.dateFrom, args.dateTo);
            break;

          default:
            throw new Error(`Ferramenta desconhecida: ${name}`);
        }

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [
            {
              type: 'text',
              text: `Erro: ${error.message}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('MCP Server (stdio) iniciado');
  }
}
