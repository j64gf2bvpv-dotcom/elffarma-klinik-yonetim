-- Kargo: doktorun önceki bakiyesi elle girilir (kullanıcı isteği, 2026-12-24: "doktorun bakiyesini manuel elle
-- gireceğim"). Kalan bakiye = önceki bakiye + kargo toplamı − ödenen. Kargonun her kaleminde aynı değer tutulur.
alter table public.cargo_shipments add column if not exists previous_balance numeric(12,2);
notify pgrst, 'reload schema';
