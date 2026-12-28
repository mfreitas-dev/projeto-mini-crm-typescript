# 🟢 Mini-CRM — Pipeline de Clientes | MCODEON

Mini-CRM em formato Kanban para acompanhar o funil de vendas da **MCODEON**, do primeiro contato até o fechamento (ou perda) do negócio. Projeto construído como estudo prático de **React + TypeScript + Node + PostgreSQL**, com foco em `useReducer`, `Context API`, tipagem forte, SQL escrito à mão e autenticação com JWT.

🔗 **[Acessar a aplicação](https://projeto-mini-crm-typescript.vercel.app/)**

  <img src="/screenshots/logo-limpo-semfundo.png" alt="Logo MCODEON" width="480" />

---

## 📸 Screenshots

Tela de Login
![Tela de Login](screenshots/Tela_de_Login.png)
Tela Principal da Aplicação
![Tela Principal da Aplicação](screenshots/Tela_Principal.png)
Tela Principal mostrando a função de Criar vários clientes em Lote e esconder os clientes que não seguiram
![Tela Principal mostrando a função de Criar vários clientes em Lote e esconder os clientes que não seguiram](screenshots/Tela_Lote_Escondidos.png)

---

## ✨ Funcionalidades

- **Login com usuário único** (JWT, expiração de 2 dias). Não há cadastro público: o usuário é criado por script no servidor.
- **Pipeline Kanban** com 5 etapas: `Lead → Proposta → Negociação → Fechado / Perdido`
- **Avançar etapa** do cliente com um clique, direto no card
- **Marcar como perdido** com um botão dedicado
- **Cadastro de novo cliente** via formulário controlado
- **Importação em lote** de clientes a partir de CSV, em uma única transação: ou entram todos, ou nenhum
- **Busca por nome** em tempo real
- **Ocultar clientes perdidos** com um clique
- **Remoção de cliente**
- **Valor total por coluna**, somando o valor estimado dos clientes daquela etapa
- **Persistência no PostgreSQL**: os dados ficam no banco, não no navegador

---

## 🏗️ Arquitetura

```
React (Vercel)  ──fetch──>  API Express (Render)  ──SQL──>  PostgreSQL (Neon)
```

O front nunca acessa o banco. Toda leitura e escrita passa pela API, que valida os dados, executa as queries e devolve o resultado. A `DATABASE_URL` e o `JWT_SECRET` ficam só no servidor.

### Estrutura

```
projeto-mini-crm-typescript/
├── src/                      # front (React + Vite)
│   ├── components/           # Board, ClientForm, ClientCard, Login, ImportarLote
│   ├── ClientsContext.tsx    # estado global + chamadas à API
│   ├── api.ts                # wrapper do fetch com token
│   └── csv.ts                # conversão de CSV em lista de clientes
└── server/                   # API (Node + Express + pg)
    ├── sql/
    │   └── schema.sql        # criação das tabelas
    └── src/
        ├── server.ts         # ponto de entrada
        ├── app.ts            # configuração do Express e rotas
        ├── db.ts             # pool de conexões
        ├── middleware/auth.ts
        ├── routes/           # recebem a requisição e respondem
        ├── queries/          # todo o SQL fica aqui
        └── scripts/createUser.ts
```

---

## 🗄️ Banco de dados

Duas tabelas, definidas em [`server/sql/schema.sql`](server/sql/schema.sql):

- **`users`**: `id`, `email` (único) e `password_hash` (bcrypt).
- **`clients`**: `id` (UUID), dados do cliente, `status` e `criado_em`. O `status` tem uma constraint `CHECK` que aceita só as cinco etapas do pipeline, e o `valor_estimado` é `NUMERIC(12,2)` com validação de não negativo.

Exemplo de consulta usada no resumo por etapa:

```sql
SELECT status, COUNT(*) AS quantidade, SUM(valor_estimado) AS total
FROM clients
GROUP BY status;
```

A importação em lote usa uma transação explícita (`BEGIN` / `COMMIT` / `ROLLBACK`) em uma única conexão do pool, para garantir que um lote nunca fique gravado pela metade.

---

## 🔌 Rotas da API

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| `GET` | `/health` | Status do servidor | não |
| `POST` | `/auth` | Login, retorna o token | não |
| `GET` | `/clients` | Lista os clientes | sim |
| `POST` | `/clients` | Cria um cliente | sim |
| `POST` | `/clients/lote` | Cria vários clientes em transação | sim |
| `GET` | `/clients/:id` | Busca um cliente | sim |
| `PATCH` | `/clients/:id/status` | Altera a etapa | sim |
| `PATCH` | `/clients/:id/notas` | Altera as observações | sim |
| `DELETE` | `/clients/:id` | Remove um cliente | sim |

---

## 🛠️ Tecnologias

**Front:** React 19, TypeScript, Vite, Context API + useReducer

**API:** Node, Express, `pg` (SQL puro, sem ORM), bcrypt, jsonwebtoken

**Banco:** PostgreSQL (Neon)

## 🌐 Deploy

- **Front:** [projeto-mini-crm-typescript.vercel.app](https://projeto-mini-crm-typescript.vercel.app/)
- **API:** [mini-crm-api-vcbv.onrender.com/health](https://mini-crm-api-vcbv.onrender.com/health)

> A API roda no plano gratuito do Render, que pausa após um tempo sem uso. A primeira requisição (geralmente o login) pode levar cerca de 30 segundos.
---

## 🚀 Rodando localmente

Você vai precisar de um banco PostgreSQL (o projeto usa o Neon, com plano gratuito).

### 1. Clonar e instalar

```bash
git clone https://github.com/mfreitas-dev/projeto-mini-crm-typescript.git
cd projeto-mini-crm-typescript

npm install           # front
cd server && npm install && cd ..
```

### 2. Configurar o servidor

Crie `server/.env`:

```
DATABASE_URL=postgresql://usuario:senha@host/banco?sslmode=require
JWT_SECRET=uma-frase-longa-e-aleatoria
PORT=3337
```

### 3. Criar as tabelas

Rode o conteúdo de `server/sql/schema.sql` no SQL Editor do seu banco.

### 4. Criar o usuário de acesso

Não existe tela de cadastro. O usuário é criado uma única vez pelo terminal:

```bash
cd server
npx tsx src/scripts/createUser.ts seu@email.com suaSenha
```

### 5. Subir a API e o front

Em um terminal, dentro de `server/`:

```bash
npm run dev
```

Em outro, na raiz do projeto, crie `.env.local`:

```
VITE_API_URL=http://localhost:3337
```

E rode:

```bash
npm run dev
```

O front estará em `http://localhost:5173`.

---

## 📥 Importação em lote

A aba de importação aceita um CSV com cabeçalho:

```
nome,empresa,contato,valorEstimado,notas
Maria Souza,Clínica Vida,(79) 99999-0000,1500,Interessada em site
,Padaria Sol,(79) 3333-0000,800,
```

- Quando `nome` está vazio, o nome da empresa é usado no lugar.
- Se qualquer linha tiver erro, nenhum cliente é gravado e a mensagem indica a linha com problema.
- Limite de 500 clientes por lote.

Esse formato foi pensado para receber listas geradas por IA, após revisão.

---

## 🌐 Deploy

- **API:** Render (Web Service), com `DATABASE_URL` e `JWT_SECRET` nas variáveis de ambiente.
- **Front:** [Vercel](https://projeto-mini-crm-typescript.vercel.app), com `VITE_API_URL` apontando para a URL pública da API.

---

## 🧠 Decisões de projeto

- **O front não importa o repositório de clientes.** O código de SQL roda só no servidor, porque importá-lo no navegador exporia a `DATABASE_URL` no bundle.
- **Sem cadastro público.** Um sistema de uso pessoal não precisa de tela de registro; criar o usuário por script elimina a porta de entrada.
- **Estado só muda depois da API confirmar.** Os componentes chamam funções do contexto, que só atualizam o `useReducer` quando a requisição retorna sucesso. A tela nunca mostra algo que não está no banco.
- **Transação na importação em lote.** Um lote parcialmente gravado seria pior que um lote recusado.

---

<p align="center">
  Desenvolvido por <strong>MCODEON</strong> — Desenvolvimento de Sites Moderno | Rápido | Eficiente
</p>