-- Visit telemetry; inserts only from Next.js route handlers via SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).

create table if not exists public.visitor_ips (
  id uuid primary key default gen_random_uuid(),
  ip text not null,
  path text,
  user_agent text,
  user_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists visitor_ips_created_at_idx on public.visitor_ips (created_at desc);

alter table public.visitor_ips enable row level security;

comment on table public.visitor_ips is 'Append-only visit telemetry; written only via Next.js API using service role.';
