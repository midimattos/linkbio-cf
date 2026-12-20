CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT DEFAULT (datetime('now')),
  tipo TEXT,
  link TEXT,
  dispositivo TEXT,
  so TEXT,
  navegador TEXT,
  marca TEXT,
  idioma TEXT,
  fuso TEXT,
  tela TEXT,
  referrer TEXT,
  ip TEXT,
  cidade TEXT,
  regiao TEXT,
  pais TEXT,
  provedor TEXT
);

CREATE INDEX IF NOT EXISTS idx_events_created ON events (created_at);
