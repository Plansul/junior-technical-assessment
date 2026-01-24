# Reflexão Técnica – Teste FullStack Plansul

Este documento detalha as decisões técnicas, correções e melhorias implementadas durante o desenvolvimento do sistema de gestão de estoque.

## 1. O que foi feito?

### Correções e Debugging (Backend & Banco de Dados)

- **Resolução do Erro de Listagem:** Identifiquei uma sabotagem proposital na rota `GET /api/produtos` que retornava um erro fixo. A lógica foi restaurada para consumir o `produtos.service`, restabelecendo o fluxo de dados.
- **Tratamento de Serialização BigInt:** Devido ao uso de `BIGSERIAL` no PostgreSQL, as APIs Next.js falhavam ao serializar IDs para JSON. Implementei uma solução global no `lib/db.ts` utilizando `BigInt.prototype.toJSON` para garantir que esses valores sejam convertidos em `String` automaticamente em todas as respostas da API.
- **Integridade de Sequências (P2002):** Corrigi o erro de restrição única (Unique Constraint) ajustando o `init.sql` para permitir que o banco gerencie os IDs automaticamente, evitando conflitos entre dados pré-existentes e novas inserções.

### Implementação do Módulo de Estoque

- **Atomicidade com Transactions:** Para cumprir o requisito de que o estoque só deve ser alterado via movimentações, utilizei `prisma.$transaction`. Isso garante que o registro do histórico (`estoque_movimentacoes`) e a atualização do saldo (`estoque`) ocorram de forma atômica — ou ambos são salvos, ou nada é alterado em caso de erro.
- **Regras de Negócio e Validação:** Implementei no `estoque.service` uma validação que impede saídas que resultariam em estoque negativo, retornando mensagens de erro claras para o usuário.

### Tratamento de Erros e Experiência do Usuário (UX)

Implementei um fluxo de tratamento de erros robusto que percorre todas as camadas da aplicação, garantindo que falhas técnicas do banco de dados sejam traduzidas em feedbacks compreensíveis para o usuário final.

### Melhorias de Feedback na Interface
- **Validação de SKU Duplicado:**
  - **Problema:** Tentativas de criar produtos com SKUs já existentes geravam erros genéricos de servidor (500).
  - **Solução:** A rota `POST /api/produtos` agora captura o erro `P2002` do Prisma (Unique Constraint) e retorna uma mensagem amigável: *"Já existe um produto cadastrado com este SKU"*.
  
- **Integridade Referencial em Categorias:**
  - **Problema:** A exclusão de categorias com produtos vinculados falhava silenciosamente ou com erro técnico.
  - **Solução:** Implementei a captura do erro `P2003` (Foreign Key Constraint) na rota `DELETE /api/categorias/[id]`. Agora o sistema informa ao usuário que a exclusão não é permitida enquanto houver dependências ativas.

### Decisões de Arquitetura de Erros
- **Propagação Limpa:** Os repositórios foram mantidos sem blocos `try/catch` internos para permitir que as exceções originais do Prisma cheguem intactas à camada de API, onde o tratamento de status HTTP (400, 404, 500) é centralizado.
- **Notificações em Tempo Real:** No front-end, configurei os componentes `AddProductModal` e `DeleteCategoryDialog` para consumir o objeto de erro do React Query, exibindo as mensagens personalizadas via `sonner` (toasts).

### Frontend e UX (Busca e Filtros)

- **Filtros Reativos (Parte 3 do Desafio):** Implementei um sistema de filtragem no frontend utilizando `useMemo` para as quatro abas principais.
  - **Categorias e Produtos:** Busca textual por Nome e SKU.
  - **Estado do Estoque:** Busca por Produto/SKU e destaque visual para itens sem saldo.
  - **Histórico:** Filtro combinado por Produto e Tipo de Movimentação (Entrada/Saída).
- **Consistência de Interface:** Reativei as abas de Estoque e Histórico no componente de `Tabs`, ajustando o grid de layout para garantir responsividade e enquadramento visual correto.

## 2. O que poderia ser diferente?

### Rastreabilidade Total (Ajuste Inicial)
Atualmente, produtos criados via `init.sql` possuem saldo sem uma movimentação de origem correspondente. Uma abordagem ideal seria disparar uma movimentação automática de "Saldo Inicial" no momento da criação de qualquer produto, garantindo auditoria completa desde o primeiro registro.

### Padronização de Tipos de Dados
Para um projeto desta escala, o uso de `Int` padrão ou `UUID` para chaves primárias simplificaria o código, eliminando a necessidade de hacks de serialização de `BigInt` e facilitando o consumo por diferentes clientes (web, mobile, integrações externas).

## 3. Sugestões de Próximos Passos (Melhorias Futuras)

### Inteligência de Inventário
- **Custo Médio e Valor de Estoque:** Implementar o registro do valor financeiro nas movimentações para calcular o Custo Médio Ponderado, permitindo que o gestor saiba o valor real do capital imobilizado em estoque.
- **Alertas de Reposição:** Criar um sistema de notificações ou destaques visuais (badges) automáticos quando um produto atingir o `estoque_minimo`, automatizando a identificação de necessidade de compra.

### Expansão de Regras de Negócio
- **Gestão de Perdas:** Adicionar tipos de movimentação específicos para "Avaria", "Vencimento" ou "Roubo", permitindo separar saídas operacionais (vendas) de perdas patrimoniais.
- **Relatórios de Giro de Estoque:** Utilizar o histórico de movimentações para calcular quais produtos saem mais rápido, auxiliando no planejamento de compras.



---