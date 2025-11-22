import { z } from 'zod';

// Schemas de autenticação
export const AuthConfigSchema = z.object({
  clientId: z.string(),
  clientSecret: z.string(),
  redirectUri: z.string(),
  accessToken: z.string().optional(),
  refreshToken: z.string().optional(),
});

export type AuthConfig = z.infer<typeof AuthConfigSchema>;

// Schemas de produtos
export const ProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number(),
  currency_id: z.string(),
  available_quantity: z.number(),
  status: z.string(),
  condition: z.string(),
  permalink: z.string().optional(),
});

export type Product = z.infer<typeof ProductSchema>;

// Schemas de pedidos
export const OrderSchema = z.object({
  id: z.number(),
  status: z.string(),
  date_created: z.string(),
  total_amount: z.number(),
  currency_id: z.string(),
  buyer: z.object({
    id: z.number(),
    nickname: z.string(),
    email: z.string().optional(),
  }),
});

export type Order = z.infer<typeof OrderSchema>;

// Schemas de perguntas
export const QuestionSchema = z.object({
  id: z.number(),
  text: z.string(),
  status: z.string(),
  date_created: z.string(),
  item_id: z.string(),
  answer: z.object({
    text: z.string(),
    status: z.string(),
    date_created: z.string(),
  }).optional(),
});

export type Question = z.infer<typeof QuestionSchema>;

// Schemas de envio
export const ShipmentSchema = z.object({
  id: z.number(),
  status: z.string(),
  substatus: z.string(),
  tracking_number: z.string().optional(),
  date_created: z.string(),
});

export type Shipment = z.infer<typeof ShipmentSchema>;

// Schemas de métricas
export const MetricsSchema = z.object({
  total_visits: z.number(),
  date_from: z.string(),
  date_to: z.string(),
});

export type Metrics = z.infer<typeof MetricsSchema>;

// Configuração do servidor
export interface ServerConfig {
  mode: 'stdio' | 'rest' | 'websocket';
  port?: number;
  auth: AuthConfig;
}
