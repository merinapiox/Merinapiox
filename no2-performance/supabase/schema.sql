-- NO2 Performance · Esquema para Supabase (plan gratuito)
-- Ejecuta este archivo en Supabase > SQL Editor. Crea las tablas, la seguridad (RLS) y la función de franjas libres.

create table if not exists public.reservas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  servicio text not null,
  tamano text,
  precio_desde numeric,
  vehiculo text not null,
  matricula text,
  fecha date not null,
  franja text not null,
  nombre text not null,
  telefono text not null,
  email text,
  notas text,
  estado text not null default 'pendiente' check (estado in ('pendiente','confirmada','en_curso','terminada','cancelada'))
);

create table if not exists public.leads_concesionarios (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  empresa text not null,
  nombre text not null,
  telefono text not null,
  stock text,
  dolor text,
  mensaje text,
  estado text not null default 'pendiente' check (estado in ('pendiente','contactado','demo','piloto','cliente','descartado'))
);

alter table public.reservas enable row level security;
alter table public.leads_concesionarios enable row level security;

-- Cualquiera (la web pública) puede CREAR reservas y leads, pero no leerlos.
drop policy if exists "web crea reservas" on public.reservas;
create policy "web crea reservas" on public.reservas for insert to anon with check (estado = 'pendiente');
drop policy if exists "web crea leads" on public.leads_concesionarios;
create policy "web crea leads" on public.leads_concesionarios for insert to anon with check (estado = 'pendiente');

-- Solo usuarios del equipo (autenticados) leen y actualizan.
-- Crea los usuarios en Authentication > Users y desactiva el registro público (Authentication > Providers > Email > "Allow new users to sign up").
drop policy if exists "equipo gestiona reservas" on public.reservas;
create policy "equipo gestiona reservas" on public.reservas for all to authenticated using (true) with check (true);
drop policy if exists "equipo gestiona leads" on public.leads_concesionarios;
create policy "equipo gestiona leads" on public.leads_concesionarios for all to authenticated using (true) with check (true);

-- Franjas ocupadas de un día, sin exponer datos personales.
create or replace function public.franjas_ocupadas(dia date)
returns table (franja text)
language sql security definer set search_path = public as $$
  select r.franja from public.reservas r where r.fecha = dia and r.estado <> 'cancelada';
$$;
grant execute on function public.franjas_ocupadas(date) to anon, authenticated;

-- Evita dos reservas activas en la misma franja.
create unique index if not exists reservas_franja_unica on public.reservas (fecha, franja) where estado <> 'cancelada';
