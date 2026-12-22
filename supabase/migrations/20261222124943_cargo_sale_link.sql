-- Kargo kalemi ↔ cari satış kaydı bağlantısı (2026-12-22): kargo girilince
-- doktorun carisine satış olarak işlenir, stok bu satış üzerinden düşer.
alter table public.cargo_shipments
  add column if not exists sale_id uuid references public.sales(id) on delete set null;
