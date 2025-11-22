// Script para obter token usando Test User do Mercado Livre
const https = require('https');
const querystring = require('querystring');

const CLIENT_ID = '1197164076997754';
const CLIENT_SECRET = 'KuyvFA5UEVqNCXOByx7Ff7ArhLx0p1zY';

console.log('\n🔐 Obtendo Token de Test User do Mercado Livre\n');
console.log('📋 Instruções:');
console.log('1. Acesse: https://developers.mercadolivre.com.br/devcenter');
console.log('2. Vá em "Minhas Aplicações" > Sua App');
console.log('3. Clique em "Test Users" ou "Usuários de Teste"');
console.log('4. Copie o ACCESS_TOKEN de um usuário de teste');
console.log('5. Cole aqui quando solicitado\n');

// Método alternativo: Usar credenciais de test user
console.log('💡 MÉTODO ALTERNATIVO - Usando Client Credentials:');
console.log('   (Funciona para testes, mas tem limitações)\n');

const postData = querystring.stringify({
  grant_type: 'client_credentials',
  client_id: CLIENT_ID,
  client_secret: CLIENT_SECRET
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

console.log('🔄 Tentando obter token com client_credentials...\n');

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
        console.log('\n⚠️  Client Credentials não funcionou.');
        console.log('\n📋 SOLUÇÃO: Use o Test User do painel:');
        console.log('   1. https://developers.mercadolivre.com.br/devcenter');
        console.log('   2. Sua Aplicação > Test Users');
        console.log('   3. Copie o ACCESS_TOKEN do test user');
        console.log('   4. Cole no arquivo .env\n');
        process.exit(1);
      }

      console.log('✅ Token obtido!\n');
      console.log('⚠️  ATENÇÃO: Este token tem limitações (apenas leitura pública)\n');
      console.log('📋 Copie para o .env:\n');
      console.log('─'.repeat(80));
      console.log(`ML_ACCESS_TOKEN=${response.access_token}`);
      console.log('ML_REFRESH_TOKEN=  # Não disponível com client_credentials');
      console.log('─'.repeat(80));
      console.log('\n💡 Para funcionalidade completa, use o método OAuth com test user.\n');
      
    } catch (error) {
      console.log('❌ Erro ao processar resposta:', error.message);
      console.log('📄 Resposta:', data);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Erro na requisição:', error.message);
});

req.write(postData);
req.end();
