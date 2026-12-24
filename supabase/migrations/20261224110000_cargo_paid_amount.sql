-- Kargo kalemi kısmi ödeme (kullanıcı isteği, 2026-12-24: "ödendi / ödenmedi / kalan bakiye"). payment_id'deki
-- tahsilatın tutarı; NULL + payment_id dolu = tamamı ödendi (eski kayıtlar).
alter table public.cargo_shipments add column if not exists paid_amount numeric(12,2);
notify pgrst, 'reload schema';
