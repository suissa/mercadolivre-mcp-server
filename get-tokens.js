// Script para obter tokens do Mercado Livre
const https = require('https');
const querystring = require('querystring');

const CLIENT_ID = '1197164076997754';
const CLIENT_SECRET = 'KuyvFA5UEVqNCXOByx7Ff7ArhLx0p1zY';
const REDIRECT_URI = 'http://localhost:3000/callback';

// Pegue o código da URL de callback
const CODE = process.argv[2];

if (!CODE) {
  console.log('\n❌ Erro: Você precisa passar o código de autorização!\n');
  console.log('📋 Como usar:');
  console.log('   node get-tokens.js TG-SEU_CODIGO_AQUI\n');
  console.log('🔗 Para obter o código, acesse:');
  console.log(`   https://auth.mercadolivre.com.br/authorization?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}\n`);
  process.exit(1);
}

const postData = querystring.stringify({
  grant_type: 'authorization_code',
  client_id: CLIENT_ID,
  client_secret: CLIENT_SECRET,
  code: CODE,
  redirect_uri: REDIRECT_URI
});

const options = {
  hostname: 'api.mercadolibre.com',
  port: 443,
  path: '/oauth/token',
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': postData.length
  }
};

console.log('\n🔄 Trocando código por tokens...\n');

const req = https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      if (response.error) {
        console.log('❌ Erro:', response.error);
        console.log('📝 Descrição:', response.error_description || 'Sem descrição');
        console.log('\n💡 Dica: O código expira em 10 minutos. Gere um novo código e tente novamente.\n');
        process.exit(1);
      }

      console.log('✅ Tokens obtidos com sucesso!\n');
      console.log('📋 Copie e cole no seu arquivo .env:\n');
      console.log('─'.repeat(80));
      console.log(`ML_ACCESS_TOKEN=${response.access_token}`);
      console.log(`ML_REFRESH_TOKEN=${response.refresh_token}`);
      console.log('─'.repeat(80));
      console.log('\n📝 Informações adicionais:');
      console.log(`   • Expira em: ${response.expires_in} segundos (${Math.floor(response.expires_in / 3600)} horas)`);
      console.log(`   • User ID: ${response.user_id}`);
      console.log(`   • Scopes: ${response.scope}`);
      console.log('\n💾 Salve esses tokens no arquivo ML/mcp-server/.env');
      console.log('🔄 O refresh_token dura 6 meses e será renovado automaticamente\n');
      
    } catch (error) {
      console.log('❌ Erro ao processar resposta:', error.message);
      console.log('📄 Resposta recebida:', data);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Erro na requisição:', error.message);
});

req.write(postData);
req.end();
