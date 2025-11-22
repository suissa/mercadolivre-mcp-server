# 🔧 Guia de Solução de Problemas

Este guia ajuda a resolver os problemas mais comuns ao usar o MCP Server do Mercado Livre.

## 📋 Índice

- [Problemas de Instalação](#problemas-de-instalação)
- [Problemas de Autenticação](#problemas-de-autenticação)
- [Problemas de Conexão](#problemas-de-conexão)
- [Problemas de Execução](#problemas-de-execução)
- [Problemas com Kiro](#problemas-com-kiro)
- [Erros Comuns da API](#erros-comuns-da-api)

## Problemas de Instalação

### ❌ Erro: "Cannot find module"

**Sintomas:**
```
Error: Cannot find module '@modelcontextprotocol/sdk'
```

**Solução:**
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
```

### ❌ Erro: "tsc: command not found"

**Sintomas:**
```
'tsc' is not recognized as an internal or external command
```

**Solução:**
```bash
# Instalar TypeScript globalmente
npm install -g typescript

# Ou usar via npx
npx tsc
```

### ❌ Erro de compilação TypeScript

**Sintomas:**
```
error TS2307: Cannot find module 'xyz'
```

**Solução:**
```bash
# Verificar versão do TypeScript
npm list typescript

# Atualizar se necessário
npm install typescript@latest --save-dev

# Recompilar
npm run build
```

## Problemas de Autenticação

### ❌ Erro: "Unauthorized" (401)

**Sintomas:**
```json
{
  "error": "Unauthorized",
  "status": 401
}
```

**Causas Possíveis:**
1. Access token inválido ou expirado
2. Token não foi enviado no header
3. Token pertence a outro usuário

**Soluções:**

#### 1. Verificar se o token está configurado
```bash
# Verificar arquivo .env
cat .env | grep ML_ACCESS_TOKEN
```

#### 2. Renovar o token usando refresh_token
```bash
curl -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  'https://api.mercadolibre.com/oauth/token' \
  -d 'grant_type=refresh_token' \
  -d 'client_id=SEU_CLIENT_ID' \
  -d 'client_secret=SEU_CLIENT_SECRET' \
  -d 'refresh_token=SEU_REFRESH_TOKEN'
```

#### 3. Refazer o fluxo OAuth completo
Consulte o [QUICKSTART.md](QUICKSTART.md#como-obter-credenciais)

### ❌ Erro: "invalid_grant"

**Sintomas:**
```json
{
  "error": "invalid_grant",
  "error_description": "Error validating grant"
}
```

**Causas:**
- Authorization code já foi usado
- Refresh token expirado (6 meses)
- Código de autorização expirado (10 minutos)

**Solução:**
Refazer o fluxo OAuth completo para obter novos tokens.

### ❌ Erro: "invalid_client"

**Sintomas:**
```json
{
  "error": "invalid_client"
}
```

**Causas:**
- Client ID ou Client Secret incorretos
- Aplicação foi deletada ou suspensa

**Solução:**
1. Verificar credenciais no [Developers Portal](https://developers.mercadolivre.com.br/)
2. Confirmar que a aplicação está ativa
3. Atualizar .env com credenciais corretas

## Problemas de Conexão

### ❌ Erro: "ECONNREFUSED"

**Sintomas:**
```
Error: connect ECONNREFUSED 127.0.0.1:3000
```

**Causas:**
- Servidor não está rodando
- Porta incorreta
- Firewall bloqueando

**Soluções:**

#### 1. Verificar se o servidor está rodando
```bash
# Modo REST
MCP_MODE=rest npm start

# Verificar se está escutando
curl http://localhost:3000/health
```

#### 2. Verificar porta
```bash
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000
```

#### 3. Usar porta diferente
```bash
MCP_PORT=3001 MCP_MODE=rest npm start
```

### ❌ Erro: "ETIMEDOUT"

**Sintomas:**
```
Error: connect ETIMEDOUT
```

**Causas:**
- Sem conexão com internet
- API do Mercado Livre fora do ar
- Firewall bloqueando

**Soluções:**
1. Verificar conexão com internet
2. Testar acesso à API:
```bash
curl https://api.mercadolibre.com/sites/MLB
```
3. Verificar status da API: https://status.mercadolibre.com/

### ❌ Erro: "EADDRINUSE"

**Sintomas:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Causa:**
Porta já está sendo usada por outro processo.

**Solução:**
```bash
# Windows - Encontrar e matar processo
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Ou usar porta diferente
MCP_PORT=3001 npm start
```

## Problemas de Execução

### ❌ Servidor não responde

**Sintomas:**
- Servidor inicia mas não responde a requisições
- Timeout em todas as chamadas

**Diagnóstico:**
```bash
# Verificar logs
npm start 2>&1 | tee server.log

# Testar endpoint básico
curl -v http://localhost:3000/health
```

**Soluções:**
1. Verificar se há erros nos logs
2. Confirmar que o modo está correto (stdio/rest/websocket)
3. Testar com modo REST primeiro

### ❌ Erro: "Cannot read property 'data' of undefined"

**Sintomas:**
```
TypeError: Cannot read property 'data' of undefined
```

**Causa:**
Resposta da API não está no formato esperado.

**Solução:**
1. Verificar se a API mudou
2. Adicionar tratamento de erro:
```typescript
try {
  const result = await client.get('/endpoint');
  return result;
} catch (error) {
  console.error('Erro detalhado:', error.response?.data);
  throw error;
}
```

### ❌ Erro: "Rate limit exceeded"

**Sintomas:**
```json
{
  "error": "too_many_requests",
  "status": 429
}
```

**Causa:**
Muitas requisições em pouco tempo.

**Solução:**
1. Implementar retry com backoff exponencial
2. Adicionar delay entre requisições
3. Usar cache para respostas frequentes

## Problemas com Kiro

### ❌ MCP Server não aparece no Kiro

**Diagnóstico:**
1. Verificar se o arquivo mcp.json está correto
2. Confirmar caminho absoluto para index.js
3. Verificar logs do Kiro

**Solução:**
```json
{
  "mcpServers": {
    "mercadolivre": {
      "command": "node",
      "args": ["C:/caminho/COMPLETO/para/ML/mcp-server/dist/index.js"],
      "env": {
        "ML_CLIENT_ID": "...",
        "ML_CLIENT_SECRET": "...",
        "ML_ACCESS_TOKEN": "...",
        "ML_REFRESH_TOKEN": "..."
      }
    }
  }
}
```

### ❌ Ferramentas não aparecem

**Causa:**
- Servidor não iniciou corretamente
- Erro na configuração

**Solução:**
1. Testar servidor manualmente:
```bash
npm start
```
2. Verificar se dist/ foi criado:
```bash
ls -la dist/
```
3. Recompilar:
```bash
npm run build
```

### ❌ Erro ao executar ferramenta

**Sintomas:**
```
Error executing tool: ...
```

**Diagnóstico:**
1. Verificar logs do servidor
2. Testar ferramenta diretamente via REST:
```bash
curl http://localhost:3000/products/search?query=test
```

**Solução:**
1. Verificar se os parâmetros estão corretos
2. Confirmar que o token tem permissões necessárias
3. Verificar logs de erro detalhados

## Erros Comuns da API

### ❌ Erro: "forbidden" (403)

**Causa:**
- Token não tem permissões necessárias
- Usuário não é administrador da conta
- IP bloqueado

**Solução:**
1. Verificar scopes do token
2. Confirmar que o usuário é admin
3. Verificar se IP não está bloqueado

### ❌ Erro: "not_found" (404)

**Causa:**
- Recurso não existe
- ID incorreto
- Endpoint errado

**Solução:**
1. Verificar se o ID está correto
2. Confirmar que o recurso existe
3. Verificar documentação da API

### ❌ Erro: "bad_request" (400)

**Causa:**
- Parâmetros inválidos
- Formato de dados incorreto
- Campo obrigatório faltando

**Solução:**
1. Verificar documentação do endpoint
2. Validar formato dos dados
3. Conferir campos obrigatórios

## 🔍 Debug Avançado

### Habilitar logs detalhados

```bash
# Adicionar ao .env
DEBUG=*
LOG_LEVEL=debug

# Ou via linha de comando
DEBUG=* npm start
```

### Capturar requisições HTTP

```bash
# Usar proxy como mitmproxy
npm install -g mitmproxy

# Configurar proxy
export HTTP_PROXY=http://localhost:8080
export HTTPS_PROXY=http://localhost:8080
```

### Testar com curl

```bash
# Testar autenticação
curl -H "Authorization: Bearer $ACCESS_TOKEN" \
  https://api.mercadolibre.com/users/me

# Testar endpoint específico
curl -H "Authorization: Bearer $ACCESS_TOKEN" \
  https://api.mercadolibre.com/items/MLB123456789
```

## 📞 Ainda com Problemas?

Se nenhuma solução acima funcionou:

1. **Verifique a documentação oficial:**
   - [API Mercado Livre](https://developers.mercadolivre.com.br/)
   - [MCP Protocol](https://modelcontextprotocol.io/)

2. **Abra uma issue:**
   - Inclua logs completos
   - Descreva o problema detalhadamente
   - Informe versões (Node, npm, etc)

3. **Consulte a comunidade:**
   - Fórum do Mercado Livre
   - Stack Overflow
   - Discord/Slack da comunidade

## 📝 Checklist de Diagnóstico

Antes de reportar um problema, verifique:

- [ ] Node.js >= 18.0.0 instalado
- [ ] Dependências instaladas (`npm install`)
- [ ] Projeto compilado (`npm run build`)
- [ ] Arquivo .env configurado corretamente
- [ ] Credenciais válidas e ativas
- [ ] Tokens não expirados
- [ ] Conexão com internet funcionando
- [ ] API do Mercado Livre acessível
- [ ] Porta não está em uso
- [ ] Logs verificados
- [ ] Documentação consultada

---

**Última atualização:** 2024-01-18
