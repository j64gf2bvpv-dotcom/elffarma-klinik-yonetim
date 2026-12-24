-- Kargo vade hatırlatması (kullanıcı isteği, 2026-12-24: "vade tarihi gelince hatırlatma yapsın"). Kargo başına
-- tek hatırlatma; kargonun her kaleminde aynı id tutulur. Bakiye kapanınca hatırlatma silinir.
alter table public.cargo_shipments
  add column if not exists due_reminder_id uuid references public.reminders(id) on delete set null;
notify pgrst, 'reload schema';
