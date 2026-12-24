-- Kargo: hangi satış elemanı ve ödeme vadesi (kullanıcı isteği, 2026-12-22).
-- 20261222124653_cargo_sales_rep_due.sql yanlışlıkla boş uygulanmıştı; asıl değişiklik burada.
alter table public.cargo_shipments
  add column if not exists sales_rep_id uuid references public.sales_reps(id) on delete set null,
  add column if not exists payment_due date;
notify pgrst, 'reload schema';
