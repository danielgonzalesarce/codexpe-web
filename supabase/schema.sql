-- Codex Studio — tabla de leads
-- Ejecutar en el SQL Editor de Supabase.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  whatsapp text not null,
  project_type text not null,
  budget text,
  message text not null,
  source text,
  plan text
);

alter table public.leads enable row level security;

-- Sin políticas públicas: solo el service role puede leer/escribir.
-- (El service role bypasea RLS; no agregues políticas anon/authenticated
-- a menos que sepas exactamente lo que haces.)
