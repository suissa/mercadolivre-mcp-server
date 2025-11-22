#!/usr/bin/env node

import { StdioMCPServer } from './server/stdio.js';
import { RestMCPServer } from './server/rest.js';
import { WebSocketMCPServer } from './server/websocket.js';
import type { ServerConfig } from './types.js';
import dotenv from 'dotenv';
dotenv.config()

console.log("env.MCP_MODE:" , process.env.MCP_MODE)
// Configuração padrão (deve ser substituída por variáveis de ambiente ou arquivo de config)
const config: ServerConfig = {
  mode: (process.env.MCP_MODE as any) || 'stdio',
  port: process.env.MCP_PORT ? parseInt(process.env.MCP_PORT) : 3000,
  auth: {
    clientId: process.env.ML_CLIENT_ID || '',
    clientSecret: process.env.ML_CLIENT_SECRET || '',
    redirectUri: process.env.ML_REDIRECT_URI || 'http://localhost:3000/callback',
    accessToken: process.env.ML_ACCESS_TOKEN,
    refreshToken: process.env.ML_REFRESH_TOKEN,
  },
};

async function main() {
  console.error(`Iniciando MCP Server no modo: ${config.mode}`);

  switch (config.mode) {
    case 'stdio':
      const stdioServer = new StdioMCPServer(config.auth);
      await stdioServer.start();
      break;

    case 'rest':
      const restServer = new RestMCPServer(config.auth, config.port);
      await restServer.start();
      break;

    case 'websocket':
      const wsServer = new WebSocketMCPServer(config.auth, config.port);
      await wsServer.start();
      break;

    default:
      console.error(`Modo desconhecido: ${config.mode}`);
      process.exit(1);
  }
}

main().catch((error) => {
  console.error('Erro ao iniciar servidor:', error);
  process.exit(1);
});
