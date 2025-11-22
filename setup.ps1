# Setup do MCP Server para Mercado Livre (PowerShell)

Write-Host "🚀 Setup do MCP Server para Mercado Livre" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se Node.js está instalado
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js não encontrado. Por favor, instale Node.js primeiro." -ForegroundColor Red
    exit 1
}

Write-Host ""

# Verificar se npm está instalado
try {
    $npmVersion = npm --version
    Write-Host "✅ npm encontrado: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm não encontrado. Por favor, instale npm primeiro." -ForegroundColor Red
    exit 1
}

Write-Host ""

# Instalar dependências
Write-Host "📦 Instalando dependências..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependências instaladas" -ForegroundColor Green
Write-Host ""

# Criar arquivo .env se não existir
if (-not (Test-Path .env)) {
    Write-Host "📝 Criando arquivo .env..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "✅ Arquivo .env criado. Por favor, edite-o com suas credenciais." -ForegroundColor Green
} else {
    Write-Host "ℹ️  Arquivo .env já existe" -ForegroundColor Blue
}

Write-Host ""

# Compilar TypeScript
Write-Host "🔨 Compilando TypeScript..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao compilar TypeScript" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Compilação concluída" -ForegroundColor Green
Write-Host ""

# Verificar se dist foi criado
if (Test-Path dist) {
    Write-Host "✅ Pasta dist/ criada com sucesso" -ForegroundColor Green
} else {
    Write-Host "❌ Pasta dist/ não foi criada" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 Setup concluído com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Próximos passos:" -ForegroundColor Cyan
Write-Host "1. Edite o arquivo .env com suas credenciais do Mercado Livre"
Write-Host "2. Execute 'npm start' para iniciar o servidor em modo stdio"
Write-Host "3. Ou execute '$env:MCP_MODE=\"rest\"; npm start' para modo REST"
Write-Host "4. Ou execute '$env:MCP_MODE=\"websocket\"; npm start' para modo WebSocket"
Write-Host ""
Write-Host "📚 Consulte o QUICKSTART.md para mais informações" -ForegroundColor Cyan
