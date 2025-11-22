# 🚀 Guia de Início Rápido

## Instalação em 5 Minutos

### 1. Instalar Dependências

```bash
cd ML/mcp-server
npm install
```

### 2. Configurar Credenciais

Copie o arquivo de exemplo e configure suas credenciais:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do Mercado Livre:

```env
ML_CLIENT_ID=seu_client_id
ML_CLIENT_SECRET=seu_client_secret
ML_ACCESS_TOKEN=seu_access_token
ML_REFRESH_TOKEN=seu_refresh_token
```

### 3. Compilar o Projeto

```bash
npm run build
```

### 4. Executar

#### Modo STDIO (para uso com MCP)
```bash
npm start
```

#### Modo REST (API HTTP)
```bash
MCP_MODE=rest npm start
```

#### Modo WebSocket
```bash
MCP_MODE=websocket npm start
```

## 🔑 Como Obter Credenciais

### Passo 1: Criar Aplicação no Mercado Livre

1. Acesse https://developers.mercadolivre.com.br/
2. Faça login com sua conta
3. Vá em "Minhas Aplicações" → "Criar nova aplicação"
4. Preencha os dados:
   - Nome da aplicação
   - Descrição
   - Redirect URI: `http://localhost:3000/callback`
5. Copie o `Client ID` e `Client Secret`

### Passo 2: Obter Access Token

#### Opção A: Via Navegador (Recomendado)

1. Acesse a URL de autorização (substitua `SEU_CLIENT_ID`):
```
https://auth.mercadolivre.com.br/authorization?response_type=code&client_id=SEU_CLIENT_ID&redirect_uri=http://localhost:3000/callback
```

2. Autorize a aplicação

3. Você será redirecionado para:
```
http://localhost:3000/callback?code=TG-XXXXXXXX
```

4. Copie o código e troque por tokens:
```bash
curl -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  'https://api.mercadolibre.com/oauth/token' \
  -d 'grant_type=authorization_code' \
  -d 'client_id=SEU_CLIENT_ID' \
  -d 'client_secret=SEU_CLIENT_SECRET' \
  -d 'code=TG-XXXXXXXX' \
  -d 'redirect_uri=http://localhost:3000/callback'
```

5. Copie o `access_token` e `refresh_token` da resposta

#### Opção B: Via Script Node.js

Crie um arquivo `get-token.js`:

```javascript
import axios from 'axios';

const CLIENT_ID = 'seu_client_id';
const CLIENT_SECRET = 'seu_client_secret';
const CODE = 'codigo_obtido_na_url';

async function getToken() {
  const response = await axios.post('https://api.mercadolibre.com/oauth/token', {
    grant_type: 'authorization_code',
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    code: CODE,
    redirect_uri: 'http://localhost:3000/callback'
  });
  
  console.log('Access Token:', response.data.access_token);
  console.log('Refresh Token:', response.data.refresh_token);
}

getToken();
```

Execute:
```bash
node get-token.js
```

## 📝 Configurar no Kiro

Adicione ao seu arquivo `.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "mercadolivre": {
      "command": "node",
      "args": ["C:/caminho/completo/para/ML/mcp-server/dist/index.js"],
      "env": {
        "ML_CLIENT_ID": "seu_client_id",
        "ML_CLIENT_SECRET": "seu_client_secret",
        "ML_ACCESS_TOKEN": "seu_access_token",
        "ML_REFRESH_TOKEN": "seu_refresh_token"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

**Importante**: Use o caminho COMPLETO para o arquivo `index.js`

## ✅ Testar Instalação

### Teste 1: Verificar Compilação
```bash
npm run build
```

Deve criar a pasta `dist/` com os arquivos compilados.

### Teste 2: Executar em Modo REST
```bash
MCP_MODE=rest npm start
```

Acesse: http://localhost:3000/health

Deve retornar:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Teste 3: Buscar Produtos
```bash
curl "http://localhost:3000/products/search?query=notebook&limit=5"
```

## 🎯 Primeiros Comandos

Após configurar no Kiro, experimente:

1. **Buscar produtos**:
   ```
   "Busque notebooks no Mercado Livre"
   ```

2. **Listar seus produtos**:
   ```
   "Liste meus produtos ativos"
   ```

3. **Ver pedidos**:
   ```
   "Mostre os pedidos pagos de hoje"
   ```

4. **Perguntas não respondidas**:
   ```
   "Quais perguntas ainda não respondi?"
   ```

## 🔧 Solução de Problemas

### Erro: "Cannot find module"
```bash
npm install
npm run build
```

### Erro: "Unauthorized" ou "Invalid token"
- Verifique se o `access_token` está correto
- Tente renovar o token usando o `refresh_token`
- Refaça o fluxo OAuth para obter novos tokens

### Erro: "ECONNREFUSED"
- Verifique se a API do Mercado Livre está acessível
- Confirme sua conexão com a internet
- Verifique se não há firewall bloqueando

### Servidor não inicia
- Verifique se a porta 3000 está livre
- Tente usar outra porta: `MCP_PORT=3001 npm start`
- Verifique os logs de erro

## 📚 Próximos Passos

1. Leia o [README.md](README.md) completo
2. Explore os [exemplos de linguagem natural](examples/natural-language-examples.md)
3. Teste os [clientes de exemplo](examples/)
4. Consulte a [documentação da API do ML](https://developers.mercadolivre.com.br/)

## 💬 Suporte

- Issues: Abra uma issue no repositório
- Documentação: https://developers.mercadolivre.com.br/
- MCP: https://modelcontextprotocol.io/

## 🎉 Pronto!

Agora você pode gerenciar sua conta do Mercado Livre usando linguagem natural através do Kiro!
