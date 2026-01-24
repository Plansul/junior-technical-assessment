# Reflexão Técnica – Teste FullStack Júnior

## 1. O que você fez?

### Parte 1 – Debugging do Backend

#### Correções e implementações realizadas

Durante a análise inicial da aplicação, identifiquei que a listagem de produtos apresentava erro 500 (Internal Server Error) ao acessar o endpoint GET /api/produtos.
Ao investigar o código do backend, observei que o handler do método GET no arquivo src/app/api/produtos/route.ts estava implementado de forma incompleta, retornando sempre um erro 500 fixo, sem realizar qualquer chamada ao service ou ao banco de dados.

Para corrigir o problema, implementei corretamente o método GET, adicionando a chamada ao serviço responsável pela listagem de produtos. Também incluí tratamento de erros com try/catch e serialização adequada de campos do tipo BigInt, garantindo compatibilidade com o formato JSON retornado pela API.

Após a correção, a listagem de produtos passou a funcionar corretamente, retornando os dados esperados para o frontend.

#### Processo de análise e desenvolvimento

Meu processo de análise iniciou-se pela observação do erro apresentado no frontend (“Error: Failed to fetch products”) e pela verificação dos logs do servidor, que indicavam falhas recorrentes no endpoint /api/produtos.

A partir disso, localizei o arquivo responsável pelo endpoint e identifiquei que o erro não estava relacionado ao banco de dados ou ao Prisma, mas sim a uma implementação incompleta do método GET. Com base nisso, reimplementei a funcionalidade seguindo os padrões já utilizados no projeto (services, serialização de BigInt e tratamento de exceções).

---

### Parte 2 – Reimplementação e Integração do Módulo de Estoque

#### Descreva as correções e implementações realizadas

Na segunda parte do teste técnico, reimplementei completamente o módulo de estoque da aplicação, que havia sido removido do sistema. Diferente da primeira parte, onde o foco era corrigir um problema pontual, nesta etapa foi necessário desenvolver toda a estrutura de estoque do zero, tanto no backend quanto no frontend.

##### No backend:
- Criei os endpoints necessários para listagem do estado do estoque (`GET /api/estoque`) e gerenciamento de movimentações (`GET` e `POST /api/estoque_movimentacoes`)
- Implementei a arquitetura seguindo o padrão do projeto: rotas (Next.js API Routes), services e repositories
- Utilizei Prisma ORM para todas as interações com o banco de dados
- Implementei transações no Prisma para garantir atomicidade: a criação da movimentação e a atualização do estoque ocorrem na mesma transação, prevenindo inconsistências
- Respeitei a regra de negócio onde os valores de estoque só podem ser alterados por meio de movimentações de entrada/saída

##### No frontend:
- Reativei as abas "Estado do Estoque" e "Histórico de Movimentações"
- Implementei a tela de listagem do estado do estoque, exibindo nome, SKU, quantidade disponível e estoque mínimo
- Implementei a tela de histórico de movimentações, mostrando tipo (entrada/saída), quantidade, produto e data
- Criei modal com formulário para registro de novas movimentações
- Utilizei React Query para gerenciamento de estado assíncrono e cache
- Apliquei React Hook Form e Zod para validação de formulários
- Mantive consistência visual usando componentes do shadcn/ui

##### Principais correções técnicas realizadas:
1. **Serialização de BigInt**: O Prisma retornava campos do tipo `BigInt` que não podem ser serializados diretamente para JSON. Solução: converti os valores para `string` antes de retornar nas APIs
2. **Import incorreto**: No `route.ts` de movimentações, estava importando o repository de categorias ao invés do repository de movimentações
3. **Conversão de tipos**: Ajustei campos `Date` para string no formato ISO para compatibilidade com JSON
4. **Arquitetura de services**: Mantive dois services distintos - `movimentacoes.service.ts` para comunicação com API no frontend, e `estoque_movimentacoes.service.ts` para lógica de negócio com Prisma no backend

#### Explique seu processo de análise e desenvolvimento

##### 1. Análise inicial:
Comecei estudando o schema do Prisma para entender a estrutura das tabelas `produtos`, `estoque_movimentacoes` e suas relações. Identifiquei que o campo `estoque` estava na tabela `produtos` e que as movimentações deveriam modificá-lo de forma transacional.

##### 2. Implementação do backend:
Segui a ordem: schema → repositories → services → routes. Primeiro implementei a lógica de consulta (listagem), depois a lógica de criação de movimentações com validações (estoque insuficiente, quantidade inválida, produto inexistente).

##### 3. Integração frontend:
Criei os tipos TypeScript, depois os services de comunicação com API, hooks do React Query e, por fim, os componentes de UI. Testei cada camada isoladamente antes de integrar.

##### 4. Debugging:
Quando surgiram erros 500, analisei os logs do servidor no terminal. Identifiquei o erro `Do not know how to serialize a BigInt`, pesquisei sobre o problema e implementei a conversão para string. Também usei `console.error` estrategicamente nos endpoints para rastrear a origem dos erros.

##### 5. Testes manuais:
Testei os fluxos completos: listagem de estoque, listagem de movimentações, criação de entrada, criação de saída, validação de estoque insuficiente, e verificação se o estoque era atualizado corretamente após cada movimentação.

---

### Parte 3 – Filtros, Ordenação e Buscas

#### Descreva as correções e implementações realizadas
Nesta etapa final, o objetivo foi transformar as tabelas estáticas em ferramentas dinâmicas de análise, implementando um sistema de filtragem e ordenação robusto que opera diretamente no servidor (Server-side filtering).

##### No backend (Arquitetura e Lógica):
- Filtragem Inteligente de Estoque: Implementei uma lógica condicional no Prisma para identificar o status de saúde dos produtos. Em vez de valores fixos, o sistema compara dinamicamente o campo estoque com o estoque_minimo de cada produto, permitindo filtrar itens "Esgotados" (0), "Críticos" (≤ estoque_mínimo) ou "OK" (> estoque_mínimo).
- Busca Multicritério: Refatorei os repositories para suportar buscas globais usando o operador OR do Prisma, permitindo pesquisar simultaneamente por Nome, SKU ou Marca com sensibilidade a maiúsculas/minúsculas desativada (mode: 'insensitive').
- Ordenação Dinâmica: Adicionei suporte a ordenação configurável (asc e desc) para todas as tabelas, com foco principal na cronologia das movimentações e produtos.

##### No frontend (Interface e Experiência do Usuário):
- Controle Reativo: Implementei componentes de Select e Input integrados ao estado do React, permitindo que o usuário filtre movimentações por tipo (entrada/saída) e produtos por categoria ou status de estoque.
- Sincronização com React Query: Configurei as queryKeys dos hooks para incluírem todos os parâmetros de filtro. Isso garante que, ao alterar um filtro na UI, o cache seja invalidado e uma nova requisição seja disparada automaticamente para o backend.
- UI Consistente: Mantive o padrão visual utilizando componentes do shadcn/ui, garantindo que os novos filtros fossem intuitivos e responsivos.

#### Explique seu processo de análise e desenvolvimento

##### 1. Planejamento de UX e Performance:
Decidi realizar todos os filtros no backend. Embora o processamento no frontend fosse mais simples de implementar, o processamento no servidor garante que a aplicação continue rápida mesmo que o banco de dados cresça para milhares de registros.

##### 3. Gerenciamento de Estado Assíncrono:
O maior desafio foi garantir que a tabela atualizasse em tempo real. Resolvi isso vinculando o estado local dos filtros (search, status, ordem) diretamente às chaves de busca do React Query. Assim, a "conversa" entre frontend e backend tornou-se automática.

##### 4. Validação da Lógica de Negócio:
Para o filtro de status "Crítico", analisei que não bastava olhar apenas se o estoque era baixo, mas sim se ele estava abaixo do limite de segurança definido no cadastro de cada produto. Isso trouxe uma inteligência de negócio real para o módulo de estoque.

##### 5. Refinamento de Tipagem:
Atualizei as interfaces de Typescript em todas as camadas (Types -> Services -> Hooks) para garantir que novos parâmetros como categoriaId ou ordem fossem propagados com segurança de tipo, evitando erros em tempo de compilação.

---

