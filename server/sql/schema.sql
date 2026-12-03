CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE clients (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome           TEXT NOT NULL,
  empresa        TEXT NOT NULL,
  contato        TEXT NOT NULL,
  valor_estimado NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (valor_estimado >= 0),
  status         TEXT NOT NULL DEFAULT 'lead'
                 CHECK (status IN ('lead','proposta','negociacao','fechado','perdido')),
  criado_em      TIMESTAMPTZ NOT NULL DEFAULT now(),
  notas          TEXT NOT NULL DEFAULT ''
);

CREATE INDEX idx_clients_status ON clients (status);