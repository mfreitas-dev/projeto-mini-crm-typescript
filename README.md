# 🟢 Mini-CRM — Pipeline de Clientes | MCODEON

Mini-CRM em formato Kanban para acompanhar o funil de vendas da **MCODEON**, do primeiro contato até o fechamento (ou perda) do negócio. Projeto construído como estudo prático de **React + TypeScript**, com foco em `useReducer`, `Context API` e tipagem forte.

<p align="center">
  <img src="/screenshots/logo-limpo-semfundo.png" alt="Logo MCODEON" width="480" />
</p>

---

## 📸 Screenshots

### Visão geral do Kanban

<p align="center">
  <img src="/screenshots/Captura de tela_14-8-2026_235634_projeto-mini-crm-typescript-pmphqblaq-mfreitas-devs-projects.vercel.jpeg" alt="Board Kanban completo" width="900" />
</p>

### Formulário de novo cliente

<p align="center">
  <img src="/screenshots/Captura de tela_15-8-2026_036_projeto-mini-crm-typescript.vercel.app.jpeg" alt="Formulário de novo cliente" width="900" />
</p>

### Busca por nome

<p align="center">
  <img src="/screenshots/Captura de tela_15-8-2026_0549_projeto-mini-crm-typescript.vercel.app.jpeg" alt="Busca por nome do cliente" width="900" />
</p>

### Card do cliente + avanço de etapa

<p align="center">
  <img src="/screenshots/Captura de tela 2026-08-15 000707.png" alt="Card de cliente" width="500" />
</p>

---

## ✨ Funcionalidades

- **Pipeline Kanban** com 5 etapas: `Lead → Proposta → Negociação → Fechado / Perdido`
- **Avançar etapa** do cliente com um clique, direto no card
- **Cadastro de novo cliente** via formulário controlado (nome, empresa, contato, valor estimado, notas)
- **Busca por nome** em tempo real, filtrando os cards exibidos
- **Valor total por coluna**, somando o valor estimado dos clientes daquela etapa
- **Persistência automática em `localStorage`** — os dados continuam lá após recarregar a página
- **Tema escuro**, com identidade visual da MCODEON

---

## 🛠️ Tecnologias

| Tecnologia | Versão |
|---|---|
| React | 19.2.8 |
| React DOM | 19.2.8 |
| TypeScript | 7.0.2 |
| Vite | 8.2.1 |

**Padrões aplicados:**
- `useReducer` + `Context API` para gerenciamento de estado global do pipeline
- Union types discriminadas (`Action`) com checagem exaustiva via `never`
- Utility types (`Omit`, `Partial`, `Record`) para tipagem precisa de payloads e props
- Hook customizado `useClients()` com type guard
- Funções genéricas `loadState<T>` / `saveState<T>` para persistência tipada

---

## 🚀 Rodando localmente

```bash
# clonar o repositório
git clone https://github.com/mfreitas-dev/projeto-mini-crm-typescript.git

# entrar na pasta
cd projeto-mini-crm-typescript

# instalar dependências
npm install

# rodar em modo desenvolvimento
npm run dev
```

O app estará disponível em `http://localhost:5173`.

---

## 📦 Build de produção

```bash
npm run build
```

## 🌐 Deploy

Aplicação hospedada na **Vercel**.

🔗 [Acessar aplicação](https://projeto-mini-crm-typescript.vercel.app)

---

## 📋 Estrutura do pipeline

```
Lead → Proposta → Negociação → Fechado
                              ↘ Perdido
```

Cada cliente entra no funil como `Lead` e avança manualmente pelas etapas conforme a negociação evolui, até ser marcado como `Fechado` (venda concluída) ou `Perdido` (oportunidade encerrada sem êxito).

---

<p align="center">
  Desenvolvido por <strong>MCODEON</strong> — Desenvolvimento de Sites Moderno | Rápido | Eficiente
</p>