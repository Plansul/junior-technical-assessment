# Documentação da API – Gestão de Estoque

Esta API foi construída seguindo os princípios REST e utiliza o Prisma ORM para persistência no PostgreSQL.

## Endpoints de Produtos

### `GET /api/produtos`
Retorna a lista de todos os produtos com suas respectivas categorias.

### `POST /api/produtos`
Cria um novo produto.
- **Campos:** `nome`, `sku`, `categoria_id`, `estoque_minimo`, `marca`.
- **Validação:** O campo `sku` deve ser único.

---

## Endpoints de Estoque (Módulo Reimplementado)

### `GET /api/estoque`
Retorna o saldo atual consolidado de todos os produtos.
- **Relações:** Inclui os detalhes do produto (Nome e SKU).

### `GET /api/estoque/movimentacoes`
Retorna o histórico cronológico de todas as entradas e saídas.

### `POST /api/estoque/movimentacoes`
Registra uma nova movimentação e atualiza o saldo automaticamente.
- **Payload:**
  ```json
  {
    "produto_id": "1",
    "quantidade": 10,
    "tipo": "entrada"
  }

