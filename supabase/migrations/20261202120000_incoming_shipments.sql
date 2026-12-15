-- Kullanıcı isteği (2026-12-02): Stok Yönetimi'nde "Ürün Sevkiyatı / Yeni
-- Gelen Ürünler" bölümü — tedarikçiden yola çıkmış / gelmiş ürünlerin takibi.
-- Her satır bir ürün (Kargo panelindeki gibi); aynı sevkiyat irsaliye no ile
-- gruplanabilir. "Teslim alındı" işaretlenince istemci record_stock_movement
-- ile stok GİRİŞİ yapar (lot/SKT girildiyse yeni bir parti açarak), lot_id
-- geri almada aynı partiden düşmek için burada saklanır. Paylaşımlı güven
-- modeli (herhangi bir aktif personel okuyup yazabilir).
create table public.incoming_shipments (
  id             uuid primary key default gen_random_uuid(),
  supplier       text,
  waybill_no     text,
  product_id     uuid references public.products(id) on delete set null,
  product_name   text not null,
  quantity       integer not null check (quantity > 0),
  lot_no         text,
  expiry_date    date,
  status         text not null default 'yolda'
                   check (status in ('siparis', 'yolda', 'teslim_alindi')),
  expected_date  date,
  received_at    timestamptz,
  lot_id         uuid references public.product_lots(id) on delete set null,
  note           text,
  reminder_id    uuid references public.reminders(id) on delete set null,
  created_by     uuid references public.staff(id),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

alter table public.incoming_shipments enable row level security;

create policy incoming_shipments_all_staff on public.incoming_shipments
  for all
  using (is_active_staff())
  with check (is_active_staff());

create trigger incoming_shipments_set_updated_at
  before update on public.incoming_shipments
  for each row execute function public.set_updated_at();

grant all on public.incoming_shipments to authenticated;
grant all on public.incoming_shipments to service_role;

notify pgrst, 'reload schema';
