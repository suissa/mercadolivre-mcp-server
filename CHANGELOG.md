# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2024-01-18

### ✨ Adicionado

#### Core
- Servidor MCP completo com suporte a stdio, REST e WebSocket
- Cliente HTTP para API do Mercado Livre com refresh automático de tokens
- Sistema de tipos TypeScript com validação Zod
- Tratamento de erros robusto

#### Ferramentas - Produtos
- `search_products` - Buscar produtos no marketplace
- `get_product` - Obter detalhes de um produto específico
- `get_user_products` - Listar produtos de um usuário
- `create_product` - Criar novo produto
- `update_product` - Atualizar produto existente
- `update_stock` - Atualizar estoque
- `update_price` - Atualizar preço
- `pause_product` - Pausar produto
- `activate_product` - Ativar produto pausado

#### Ferramentas - Pedidos
- `get_seller_orders` - Listar pedidos do vendedor
- `get_buyer_orders` - Listar pedidos do comprador
- `get_order` - Obter detalhes de um pedido
- `search_order` - Buscar pedido específico
- `get_order_shipment` - Obter informações de envio do pedido

#### Ferramentas - Perguntas
- `get_item_questions` - Listar perguntas de um produto
- `get_received_questions` - Listar perguntas recebidas
- `get_question` - Obter detalhes de uma pergunta
- `ask_question` - Fazer uma pergunta
- `answer_question` - Responder uma pergunta
- `get_unanswered_questions` - Listar perguntas não respondidas
- `block_user` - Bloquear usuário
- `get_blocked_users` - Listar usuários bloqueados

#### Ferramentas - Envios
- `get_shipment` - Obter detalhes de um envio
- `get_item_shipping_options` - Obter opções de envio de um produto
- `get_site_shipping_methods` - Listar métodos de envio disponíveis
- `get_user_shipping_preferences` - Obter preferências de envio do usuário
- `print_shipment_label` - Gerar etiquetas (PDF/ZPL2)
- `get_shipment_tracking` - Rastrear envio

#### Ferramentas - Métricas
- `get_user_item_visits` - Obter visitas de produtos do usuário
- `get_user_item_visits_time_window` - Visitas por período
- `get_item_visits` - Visitas de um produto específico
- `get_multiple_items_visits` - Visitas de múltiplos produtos
- `get_user_questions` - Métricas de perguntas
- `get_user_phone_views` - Visualizações de contato

#### Documentação
- README.md completo com exemplos
- QUICKSTART.md para início rápido
- Exemplos de uso com linguagem natural
- Exemplos de clientes REST e WebSocket
- Scripts de setup automatizado (Bash e PowerShell)
- Configuração de exemplo para Kiro

#### Testes
- Testes unitários básicos com Vitest
- Validação de schemas com Zod

### 🔧 Configuração
- Suporte a variáveis de ambiente
- Arquivo .env.example
- Configuração flexível de modo de operação
- Suporte a múltiplas portas

### 🔐 Segurança
- Refresh automático de tokens OAuth
- Interceptors para renovação de tokens expirados
- Validação de entrada com Zod
- Tratamento seguro de credenciais

### 📚 Documentação
- Documentação completa da API
- Exemplos práticos de uso
- Guia de solução de problemas
- Referência de todas as ferramentas disponíveis

## [Unreleased]

### 🚀 Planejado
- [ ] Suporte a notificações em tempo real
- [ ] Cache de respostas frequentes
- [ ] Dashboard web para monitoramento
- [ ] Suporte a múltiplas contas
- [ ] Integração com webhooks do Mercado Livre
- [ ] Logs estruturados
- [ ] Métricas de performance
- [ ] Testes de integração
- [ ] CI/CD pipeline
- [ ] Docker support

### 💡 Ideias Futuras
- [ ] CLI interativo
- [ ] Automações avançadas
- [ ] Análise de dados com IA
- [ ] Recomendações de preços
- [ ] Detecção de fraudes
- [ ] Integração com outros marketplaces

## Notas de Versão

### Compatibilidade
- Node.js >= 18.0.0
- TypeScript >= 5.0.0
- API do Mercado Livre v1

### Breaking Changes
Nenhum (primeira versão)

### Migrações
Não aplicável (primeira versão)

### Dependências
- @modelcontextprotocol/sdk: ^1.0.0
- axios: ^1.7.0
- express: ^4.21.0
- ws: ^8.18.0
- zod: ^3.23.0

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes sobre como contribuir.

## Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
