import axios from 'axios';

const API_URL = 'http://localhost:3000';

async function main() {
  try {
    // 1. Buscar produtos
    console.log('1. Buscando produtos...');
    const searchResult = await axios.get(`${API_URL}/products/search`, {
      params: { query: 'notebook', limit: 5 }
    });
    console.log('Produtos encontrados:', searchResult.data.length);

    // 2. Obter detalhes de um produto
    if (searchResult.data.length > 0) {
      const itemId = searchResult.data[0].id;
      console.log(`\n2. Obtendo detalhes do produto ${itemId}...`);
      const product = await axios.get(`${API_URL}/products/${itemId}`);
      console.log('Produto:', product.data.title);
      console.log('Preço:', product.data.price);
    }

    // 3. Listar pedidos do vendedor
    console.log('\n3. Listando pedidos...');
    const orders = await axios.get(`${API_URL}/sellers/123456789/orders`, {
      params: { status: 'paid', limit: 10 }
    });
    console.log('Pedidos encontrados:', orders.data.length);

    // 4. Listar perguntas não respondidas
    console.log('\n4. Listando perguntas não respondidas...');
    const questions = await axios.get(`${API_URL}/questions/received`, {
      params: { status: 'UNANSWERED', limit: 10 }
    });
    console.log('Perguntas não respondidas:', questions.data.length);

    // 5. Responder uma pergunta (exemplo)
    if (questions.data.length > 0) {
      const questionId = questions.data[0].id;
      console.log(`\n5. Respondendo pergunta ${questionId}...`);
      const answer = await axios.post(`${API_URL}/questions/${questionId}/answer`, {
        text: 'Olá! Sim, temos em estoque. Obrigado pela pergunta!'
      });
      console.log('Resposta enviada:', answer.data);
    }

    // 6. Atualizar estoque de um produto
    console.log('\n6. Atualizando estoque...');
    const updateStock = await axios.put(`${API_URL}/products/MLB123456789/stock`, {
      quantity: 50
    });
    console.log('Estoque atualizado:', updateStock.data);

    // 7. Obter métricas de visitas
    console.log('\n7. Obtendo métricas de visitas...');
    const visits = await axios.get(`${API_URL}/users/123456789/visits`, {
      params: {
        dateFrom: '2024-01-01T00:00:00.000Z',
        dateTo: '2024-01-31T23:59:59.999Z'
      }
    });
    console.log('Total de visitas:', visits.data.total_visits);

  } catch (error: any) {
    console.error('Erro:', error.response?.data || error.message);
  }
}

main();
