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
