-- Kargo kalemi fiyatı ve ödeme bağlantısı (kullanıcı isteği, 2026-12-24: "ürünlerin ayrı ayrı rakamları yazmalı,
-- manuel girilebilsin; ödendi/ödenmedi, kalan bakiye"). payment_id doluysa kalem ödendi sayılır — tahsilat
-- doktorun carisine işlenmiş gerçek bir payments kaydıdır.
alter table public.cargo_shipments
  add column if not exists unit_price numeric(12,2),
  add column if not exists payment_id uuid references public.payments(id) on delete set null;
notify pgrst, 'reload schema';
