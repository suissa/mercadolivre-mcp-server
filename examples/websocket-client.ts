import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3001';

function sendMessage(ws: WebSocket, id: string, method: string, params: any) {
  ws.send(JSON.stringify({ id, method, params }));
}

async function main() {
  const ws = new WebSocket(WS_URL);

  ws.on('open', () => {
    console.log('Conectado ao servidor WebSocket');

    // 1. Buscar produtos
    console.log('\n1. Buscando produtos...');
    sendMessage(ws, '1', 'search_products', {
      query: 'notebook',
      limit: 5
    });

    // 2. Listar pedidos (após 2 segundos)
    setTimeout(() => {
      console.log('\n2. Listando pedidos...');
      sendMessage(ws, '2', 'get_seller_orders', {
        sellerId: '123456789',
        status: 'paid',
        limit: 10
      });
    }, 2000);

    // 3. Listar perguntas não respondidas (após 4 segundos)
    setTimeout(() => {
      console.log('\n3. Listando perguntas não respondidas...');
      sendMessage(ws, '3', 'get_received_questions', {
        status: 'UNANSWERED',
        limit: 10
      });
    }, 4000);

    // 4. Atualizar estoque (após 6 segundos)
    setTimeout(() => {
      console.log('\n4. Atualizando estoque...');
      sendMessage(ws, '4', 'update_stock', {
        itemId: 'MLB123456789',
        quantity: 50
      });
    }, 6000);

    // 5. Obter métricas (após 8 segundos)
    setTimeout(() => {
      console.log('\n5. Obtendo métricas de visitas...');
      sendMessage(ws, '5', 'get_user_visits', {
        userId: '123456789',
        dateFrom: '2024-01-01T00:00:00.000Z',
        dateTo: '2024-01-31T23:59:59.999Z'
      });
    }, 8000);

    // Fechar conexão após 10 segundos
    setTimeout(() => {
      console.log('\nFechando conexão...');
      ws.close();
    }, 10000);
  });

  ws.on('message', (data: Buffer) => {
    const response = JSON.parse(data.toString());
    
    if (response.type === 'welcome') {
      console.log('Mensagem do servidor:', response.message);
      return;
    }

    console.log(`\nResposta para requisição ${response.id}:`);
    
    if (response.error) {
      console.error('Erro:', response.error);
    } else {
      console.log('Resultado:', JSON.stringify(response.result, null, 2));
    }
  });

  ws.on('error', (error) => {
    console.error('Erro WebSocket:', error);
  });

  ws.on('close', () => {
    console.log('Conexão fechada');
  });
}

main();
