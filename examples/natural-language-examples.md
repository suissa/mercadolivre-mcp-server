# Exemplos de Uso com Linguagem Natural

Este documento mostra como usar o MCP Server do Mercado Livre através de linguagem natural.

## 🛍️ Gerenciamento de Produtos

### Buscar Produtos
```
"Busque notebooks com preço até 3000 reais"
"Encontre produtos de iPhone disponíveis"
"Mostre os 10 produtos mais vendidos de eletrônicos"
```

### Gerenciar Estoque
```
"Atualize o estoque do produto MLB123456789 para 50 unidades"
"Adicione 20 unidades ao estoque do produto XYZ"
"Verifique o estoque atual de todos os meus produtos"
"Quais produtos estão com estoque baixo (menos de 5 unidades)?"
```

### Atualizar Preços
```
"Altere o preço do produto MLB123 para R$ 1.999,90"
"Aumente o preço de todos os notebooks em 10%"
"Aplique um desconto de 15% no produto ABC"
```

### Pausar/Ativar Produtos
```
"Pause o produto MLB123456789"
"Ative todos os produtos pausados"
"Desative temporariamente os produtos sem estoque"
```

## 📦 Gerenciamento de Pedidos

### Listar Pedidos
```
"Mostre todos os pedidos pagos de hoje"
"Liste os pedidos pendentes dos últimos 7 dias"
"Quais pedidos estão aguardando envio?"
"Mostre os pedidos cancelados desta semana"
```

### Detalhes de Pedidos
```
"Mostre os detalhes do pedido 123456789"
"Qual o status do pedido ABC?"
"Quem comprou o pedido XYZ?"
```

### Filtrar Pedidos
```
"Liste pedidos com valor acima de R$ 500"
"Mostre pedidos do comprador João Silva"
"Quais pedidos foram feitos em janeiro de 2024?"
```

## 💬 Perguntas e Respostas

### Listar Perguntas
```
"Mostre todas as perguntas não respondidas"
"Liste as perguntas recebidas hoje"
"Quais perguntas estão aguardando resposta há mais de 24 horas?"
```

### Responder Perguntas
```
"Responda a pergunta 123 dizendo que o produto está disponível"
"Responda todas as perguntas sobre prazo de entrega com 'Entrega em 3 dias úteis'"
"Envie uma resposta automática para perguntas sobre estoque"
```

### Gerenciar Perguntas
```
"Bloqueie o usuário que fez a pergunta 456"
"Mostre os usuários bloqueados"
"Marque a pergunta 789 como respondida"
```

## 📮 Envios

### Consultar Envios
```
"Mostre o status do envio 123456789"
"Liste todos os envios pendentes"
"Quais envios estão atrasados?"
```

### Gerar Etiquetas
```
"Gere etiquetas em PDF para os envios 123, 456 e 789"
"Crie etiquetas Zebra (ZPL2) para todos os envios de hoje"
"Imprima a etiqueta do pedido ABC"
```

### Rastreamento
```
"Qual o código de rastreamento do envio 123?"
"Mostre o histórico de rastreamento do pedido XYZ"
"Liste todos os envios entregues esta semana"
```

## 📊 Métricas e Análises

### Visitas
```
"Quantas visitas meus produtos tiveram este mês?"
"Mostre as visitas do produto MLB123 nos últimos 7 dias"
"Qual produto teve mais visitas esta semana?"
```

### Perguntas Recebidas
```
"Quantas perguntas recebi hoje?"
"Mostre o histórico de perguntas do último mês"
"Qual produto recebeu mais perguntas?"
```

### Visualizações de Contato
```
"Quantas pessoas clicaram em 'Ver telefone' hoje?"
"Mostre as visualizações de contato por produto"
"Qual o horário com mais visualizações?"
```

### Análises Gerais
```
"Faça um resumo das vendas desta semana"
"Compare as métricas deste mês com o mês passado"
"Quais são os produtos com melhor desempenho?"
```

## 🔄 Automações

### Respostas Automáticas
```
"Configure resposta automática para perguntas sobre prazo de entrega"
"Responda automaticamente perguntas sobre estoque"
"Crie uma resposta padrão para perguntas sobre formas de pagamento"
```

### Alertas
```
"Me avise quando um produto ficar com estoque baixo"
"Notifique quando houver uma nova pergunta"
"Alerte sobre pedidos não enviados há mais de 2 dias"
```

### Atualizações em Lote
```
"Atualize o estoque de todos os produtos da categoria eletrônicos"
"Aplique 10% de desconto em todos os produtos com estoque alto"
"Pause todos os produtos sem estoque"
```

## 🎯 Casos de Uso Complexos

### Gestão Diária
```
"Mostre um resumo das atividades de hoje: novos pedidos, perguntas não respondidas e produtos com estoque baixo"
```

### Preparação de Envios
```
"Liste todos os pedidos pagos que precisam de etiqueta e gere as etiquetas em PDF"
```

### Análise de Performance
```
"Compare as vendas desta semana com a semana passada e mostre os produtos que mais cresceram"
```

### Atendimento ao Cliente
```
"Mostre todas as perguntas não respondidas, ordene por data e responda as mais antigas primeiro"
```

## 💡 Dicas

1. **Seja específico**: Quanto mais detalhes você fornecer, melhor será o resultado
2. **Use datas**: Especifique períodos para obter dados mais relevantes
3. **Combine ações**: Você pode fazer múltiplas operações em uma única solicitação
4. **Verifique resultados**: Sempre confirme as ações antes de executá-las em produção

## 🔐 Segurança

Lembre-se de:
- Nunca compartilhar seus tokens de acesso
- Usar HTTPS em produção
- Validar todas as entradas
- Manter suas credenciais seguras
- Renovar tokens regularmente
