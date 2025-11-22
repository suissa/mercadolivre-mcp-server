// Teste da API do Mercado Livre com diferentes métodos
const https = require('https');

const ACCESS_TOKEN = 'APP_USR-1197164076997754-111821-f10d5fa525196db499def9691c5cbfee-86142715';

console.log('\n🔍 Testando API do Mercado Livre...\n');

// Teste 1: Buscar produtos (público)
console.log('1️⃣ Testando busca pública de produtos...');
const options1 = {
  hostname: 'api.mercadolibre.com',
  port: 443,
  path: '/sites/MLB/search?q=notebook&limit=5',
  method: 'GET',
  headers: {
    'User-Agent': 'MCP-Server/1.0',
    'Accept': 'application/json'
  }
};

https.get(options1, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    if (res.statusCode === 200) {
      const result = JSON.parse(data);
      console.log(`   ✅ Sucesso! Encontrados ${result.results.length} produtos`);
      console.log(`   📦 Primeiro produto: ${result.results[0]?.title}\n`);
    } else {
      console.log(`   ❌ Erro ${res.statusCode}: ${data}\n`);
    }
    
    // Teste 2: Buscar com autenticação
    console.log('2️⃣ Testando busca com autenticação...');
    const options2 = {
      hostname: 'api.mercadolibre.com',
      port: 443,
      path: '/sites/MLB/search?q=notebook&limit=5',
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'User-Agent': 'MCP-Server/1.0',
        'Accept': 'application/json'
      }
    };
    
    https.get(options2, (res2) => {
      let data2 = '';
      res2.on('data', (chunk) => { data2 += chunk; });
      res2.on('end', () => {
        if (res2.statusCode === 200) {
          const result = JSON.parse(data2);
          console.log(`   ✅ Sucesso! Encontrados ${result.results.length} produtos`);
          console.log(`   📦 Primeiro produto: ${result.results[0]?.title}\n`);
        } else {
          console.log(`   ❌ Erro ${res2.statusCode}: ${data2}\n`);
        }
        
        // Teste 3: Buscar meus produtos
        console.log('3️⃣ Testando busca dos meus produtos...');
        const options3 = {
          hostname: 'api.mercadolibre.com',
          port: 443,
          path: '/users/86142715/items/search?limit=5',
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${ACCESS_TOKEN}`,
            'User-Agent': 'MCP-Server/1.0',
            'Accept': 'application/json'
          }
        };
        
        https.get(options3, (res3) => {
          let data3 = '';
          res3.on('data', (chunk) => { data3 += chunk; });
          res3.on('end', () => {
            if (res3.statusCode === 200) {
              const result = JSON.parse(data3);
              console.log(`   ✅ Sucesso! Você tem ${result.results?.length || 0} produtos`);
              if (result.results?.length > 0) {
                console.log(`   📦 Primeiro produto: ${result.results[0]}\n`);
              }
            } else {
              console.log(`   ❌ Erro ${res3.statusCode}: ${data3}\n`);
            }
            
            console.log('✅ Testes concluídos!\n');
          });
        }).on('error', (e) => {
          console.log(`   ❌ Erro de conexão: ${e.message}\n`);
        });
      });
    }).on('error', (e) => {
      console.log(`   ❌ Erro de conexão: ${e.message}\n`);
    });
  });
}).on('error', (e) => {
  console.log(`   ❌ Erro de conexão: ${e.message}\n`);
});
