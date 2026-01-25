# Reflexão Técnica – Teste FullStack Júnior

## 1. O que você fez?

### Parte 1, 2 e 3 – Debugging, Estoque e Filtros
* **Correção de Endpoints:** Identifiquei e corrigi o erro 500 na listagem de produtos, implementando o método GET e a correta serialização de `BigInt` para JSON.
* **Módulo de Estoque:** Reimplementei toda a lógica de estoque, garantindo que o saldo seja alterado apenas via movimentações, utilizando transações do Prisma para garantir a integridade e atomicidade dos dados.
* **Filtros e Buscas:** Implementei busca global (Nome/SKU/Marca) e filtros inteligentes de "Status de Estoque" (Crítico/Esgotado) processados diretamente no servidor para maior escalabilidade e performance.
* **Funcionalidade de Edição:** Finalizei os módulos de Categorias e Produtos, ajustando os schemas de validação do Zod.

#### Processo de análise e desenvolvimento
Meu foco foi a **consistência**. Analisei o schema do banco de dados para garantir que a lógica de negócio (como o cálculo de estoque crítico) fosse precisa. Utilizei o **React Query** para manter a interface sincronizada com o backend de forma automática através das `queryKeys`, garantindo que qualquer alteração nos filtros disparasse uma nova busca de forma reativa e eficiente.

---

## 2. O que poderia ser diferente? (Opcional)

* **Separação de Schemas (Criação vs. Edição):**
    * **O que mudar:** Criar schemas de Zod distintos para o formulário e para a API.
    * **Motivo/Ganho:** Durante o desenvolvimento da edição, notei que o formulário não possui o campo ID, mas a API precisa dele. Ter schemas separados evita tornar campos obrigatórios em opcionais apenas para "passar" na validação, tornando o sistema mais seguro e tipado.

* **Tratamento de Erros Padronizado:**
    * **O que mudar:** Criar uma classe de erro customizada para o backend.
    * **Motivo/Ganho:** Em vez de vários blocos `try/catch` retornando mensagens manuais, teríamos um padrão de resposta (ex: `{ code: 'NOT_FOUND', message: '...' }`), facilitando o debug no desenvolvimento e a padronização de alertas para o usuário no frontend.

---

## 3. Sugestões de próximos passos (Opcional)

* **Módulo de Marcas:** Implementar um CRUD de marcas para evitar erros de digitação e permitir filtros por marca na listagem de produtos.
* **Dashboard de Insights:** Painel visual destacando os itens mais vendidos e alertas automáticos de reposição para itens abaixo do estoque mínimo.
* **Exclusão Lógica:** Adicionar coluna `deletado_em` (em categorias e produtos) para preservar o histórico de movimentações, evitando que dados órfãos quebrem relatórios antigos.
* **Melhoria na UX de Movimentações:** No histórico de movimentações, adicionar filtros por período (data inicial e final) e um botão de **"Deletar movimentação"** ou **"Limpar histórico"**.
    * *Nota:* Esta ação seria acompanhada de uma confirmação extra (Double Check), por ser uma operação crítica de limpeza de dados.
* **Upload de Imagens:** Permitir o upload de fotos para os produtos, facilitando a identificação visual no gerenciamento do estoque.