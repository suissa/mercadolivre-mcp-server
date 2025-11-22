#!/bin/bash

echo "🚀 Setup do MCP Server para Mercado Livre"
echo "=========================================="
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale Node.js primeiro."
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"
echo ""

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Por favor, instale npm primeiro."
    exit 1
fi

echo "✅ npm encontrado: $(npm --version)"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi

echo "✅ Dependências instaladas"
echo ""

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
    cp .env.example .env
    echo "✅ Arquivo .env criado. Por favor, edite-o com suas credenciais."
else
    echo "ℹ️  Arquivo .env já existe"
fi

echo ""

# Compilar TypeScript
echo "🔨 Compilando TypeScript..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Erro ao compilar TypeScript"
    exit 1
fi

echo "✅ Compilação concluída"
echo ""

# Verificar se dist foi criado
if [ -d "dist" ]; then
    echo "✅ Pasta dist/ criada com sucesso"
else
    echo "❌ Pasta dist/ não foi criada"
    exit 1
fi

echo ""
echo "🎉 Setup concluído com sucesso!"
echo ""
echo "📋 Próximos passos:"
echo "1. Edite o arquivo .env com suas credenciais do Mercado Livre"
echo "2. Execute 'npm start' para iniciar o servidor em modo stdio"
echo "3. Ou execute 'MCP_MODE=rest npm start' para modo REST"
echo "4. Ou execute 'MCP_MODE=websocket npm start' para modo WebSocket"
echo ""
echo "📚 Consulte o QUICKSTART.md para mais informações"
