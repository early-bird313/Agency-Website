-- ============================================================
-- SmartRise Studio Portfolio - Cloudflare D1 (SQLite) Schema
-- ============================================================
-- Run in Cloudflare Dashboard -> Workers & Pages -> D1 -> Console
-- (Note: Functions also auto-create this table on first request.)

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('graphic-design', 'video-editing', 'web-development')),
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  full_screenshot_url TEXT NOT NULL DEFAULT '',
  video_url TEXT NOT NULL DEFAULT '',
  live_demo_url TEXT NOT NULL DEFAULT '',
  tags TEXT NOT NULL DEFAULT '[]',
  client TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_portfolio_created_at
  ON portfolio_projects (created_at DESC);
