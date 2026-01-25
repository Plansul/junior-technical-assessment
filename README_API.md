# 📡 Documentação da API - Gerenciamento de Estoque

Esta documentação detalha os endpoints da aplicação, organizados por módulos. Todas as rotas que lidam com IDs utilizam a serialização de `BigInt` para `string` nas respostas JSON.

---

## Categorias

### Listar categorias
**Endpoint:** `GET /api/categorias`  
**Descrição:** Retorna a lista de todas as categorias cadastradas.  
**Query Params:** 
- `search`: Filtra por nome.
- `ordem`: Ordenação cronológica (`asc` ou `desc`).

**Response – 200 OK**
```json
[
  {
    "id": "1",
    "nome": "Limpeza",
    "descricao": "Produtos de limpeza doméstica",
    "criado_em": "2026-01-24T10:00:00Z"
  }
]
```

### Criar categoria

**Endpoint:** `POST /api/categorias`
**Body:** `{ "nome": "Eletrônicos", "descricao": "Gadgets e acessórios" }`

**Response – 201 Created**

### Atualizar categoria

**Endpoint:** `PUT /api/categorias/:id`
**Body:** `{ "nome": "Eletrônicos Premium" }`

**Response – 200 OK**

### Deletar categoria

**Endpoint:** `DELETE /api/categorias/:id`

**Response – 204 No Content**

---

## Produtos

### Listar produtos

**Endpoint:** `GET /api/produtos`
**Descrição:** Retorna lista de produtos com suporte a filtros server-side.
**Query Params:**
* `search`: Busca por Nome, SKU ou Marca.
* `categoriaId`: ID da categoria para filtro.
* `filterEstoque`: Filtra status (`ok`, `critico`, `esgotado`).

**Response – 200 OK**
```json
[
  {
    "id": "10",
    "sku": "DETER-001",
    "nome": "Detergente 500ml",
    "estoque_minimo": 5,
    "marca": "Ypê",
    "categorias": { "nome": "Limpeza" }
  }
]
```

### Criar produto

**Endpoint:** `POST /api/produtos`
**Body:** `{ "sku": "ABC", "nome": "Produto", "categoria_id": "1", "estoque_minimo": 5 }`

**Response – 201 Created**

### Atualizar produto

**Endpoint:** `PUT /api/produtos/:id`
**Body:** `{ "nome": "Nome Atualizado", "estoque_minimo": 10 }`

### Deletar produto

**Endpoint:** `DELETE /api/produtos/:id`

**Response – 204 No Content**

---

## Estoque

### Listar estoque

**Endpoint:** `GET /api/estoque`
**Descrição:** Retorna o saldo atualizado (quantidade disponível) de todos os produtos cadastrados.

**Response – 200 OK**
```json
[
  {
    "id": "5",
    "produto_id": "10",
    "quantidade": 15,
    "produtos": { 
      "nome": "Detergente 500ml", 
      "sku": "DETER-001" 
    }
  }
]
```

---

## Estoque Movimentações

### Listar movimentação

**Endpoint:** `GET /api/estoque_movimentacoes`
**Descrição:** Retorna o histórico completo de todas as entradas e saídas registradas.
**Query Params:** `search`, `tipo` (`ENTRADA` ou `SAIDA`).

**Response – 200 OK**
```json
[
  {
    "id": "20",
    "produto_id": "10",
    "quantidade": 5,
    "tipo": "ENTRADA",
    "criado_em": "2026-01-24T15:00:00Z"
  }
]

```

### Criar movimentação

**Endpoint:** `POST /api/estoque_movimentacoes`
**Descrição:** Registra uma nova entrada ou saída.
**Regra:** Movimentações de `SAIDA` validam se há saldo suficiente no estoque.
**Body:** `{ "produto_id": "10", "quantidade": 2, "tipo": "SAIDA" }`

**Response – 201 Created**

---

## ⚠️ Tratamento de Erros

| Status | Mensagem Comum | Motivo |
| --- | --- | --- |
| **400** | `ID inválido` | O parâmetro ID na URL não é um formato válido. |
| **404** | `Não encontrado` | O recurso (Produto/Categoria) com o ID informado não existe. |
| **500** | `Falha ao processar` | Erro interno do servidor ou falha na conexão com o banco. |

```