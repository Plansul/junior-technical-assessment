# 📖 Guia de Uso e Configuração

Este guia contém todas as instruções necessárias para instalar, configurar e executar a aplicação de Gerenciamento de Estoque em seu ambiente local.

---

## 🚀 Como Configurar o Projeto

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de que você tem os seguintes softwares instalados em sua máquina:

-   [Node.js](https://nodejs.org/)
-   [npm](https://www.npmjs.com/)
-   [Docker](https://www.docker.com/get-started)
-   [Docker Compose](https://docs.docker.com/compose/install/)

Agora, siga os passos abaixo na ordem indicada:

### 1. Clone o repositório:

```bash
git clone https://github.com/rinmarys/junior-technical-assessment.git
cd junior-technical-assessment
```

### 2. Instalação de Dependências

Execute o seguinte comando para instalar todas as dependências do projeto listadas no projeto.
```bash
npm install
```

### 3. Inicie o banco de dados

Certifique-se que o Docker Destok esteja aberto no seu computador e rode o seguinte comando:
```bash
docker-compose up -d
```
Este comando irá iniciar um container Docker com o banco de dados PostgreSQL.

### 4. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto contendo:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/postgres"
```

### 5. Gere o Cliente Prisma

Aguarde alguns segundos para o banco iniciar completamente e execute os comandos para gerar o cliente do ORM e sincronizar o schema:
 ```bash
    npx prisma generate
    npx prisma db push
```

### 6. Execute a Aplicação

Agora você pode iniciar o servidor de desenvolvimento do Next.js, rode o comando:
```bash
npm run dev
```
Abra [http://localhost:3000](http://localhost:3000) em seu navegador para ver o resultado.

---

## Informações do Banco de Dados

O banco de dados PostgreSQL é executado dentro de um container Docker. As configurações de conexão estão definidas no arquivo `docker-compose.yml`:

-   **Host:** `localhost`
-   **Porta:** `5433`
-   **Usuário:** `postgres`
-   **Senha:** `postgres`
-   **Nome do Banco:** `postgres`