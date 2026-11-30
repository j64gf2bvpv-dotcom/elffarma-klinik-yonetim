-- Edenred dökümleri (kullanıcı isteği, 2026-11-30: "araçlarda Edenred bölümü olsun, tarihi seçip o gün tarihe göre
-- Excel ya da tablo gönderebileyim, personel personel ayırsın, alta ayrı ayrı versin").
-- Edenred'in döküm düzeni değişebildiği için satırlar olduğu gibi (başlıklar + hücreler) saklanır; personele ayırma
-- ekranda yapılır (person_col = personel / kart sahibi sütunu, yoksa plaka sütunundan araç kullanıcısı bulunur).
create table if not exists public.edenred_statements (
  id uuid primary key default gen_random_uuid(),
  statement_date date not null,
  file_name text,
  headers jsonb not null default '[]'::jsonb,
  rows jsonb not null default '[]'::jsonb,
  created_by uuid references public.staff (id) default auth.uid(),
  created_at timestamptz not null default now()
);

create index if not exists edenred_statements_date_idx on public.edenred_statements (statement_date);

alter table public.edenred_statements enable row level security;

drop policy if exists "edenred_statements_all_staff" on public.edenred_statements;
create policy "edenred_statements_all_staff" on public.edenred_statements for all
  using (public.is_active_staff()) with check (public.is_active_staff());

grant all on public.edenred_statements to authenticated;
