import { supabase } from '@/lib/supabaseClient'
import { offlineInsert, offlineUpdate, offlineDelete, getCurrentUserId } from '@/lib/offlineMutation'
import { createReminder, updateReminder, deleteReminder } from '@/features/reminders/api'
import { recordStockMovement } from '@/features/stock/api'
import type { CargoShipment, CargoStatus } from '@/types/database'

export interface CargoShipmentInput {
  customer_id?: string | null
  recipient_name: string
  phone?: string | null
  address?: string | null
  product_id?: string | null
  product_name: string
  quantity: number
  ship_date?: string | null
  note?: string | null
}

export async function fetchCargoShipments(): Promise<CargoShipment[]> {
  const { data, error } = await supabase
    .from('cargo_shipments')
    .select('*')
    .order('status', { ascending: true })
    .order('ship_date', { ascending: true, nullsFirst: false })
  if (error) throw error
  return data as CargoShipment[]
}

/**
 * Gönderim tarihi girilirse Hatırlatmalar'da da (dolayısıyla Ajanda'da)
 * görünsün diye bağlı bir hatırlatma da oluşturuluyor — kargo silinirse ya da
 * tarihi kaldırılırsa bu hatırlatma da temizleniyor (reminder_id ile takip
 * edilir, bkz. updateCargoShipment/deleteCargoShipment).
 */
export async function createCargoShipment(input: CargoShipmentInput): Promise<CargoShipment> {
  const createdBy = await getCurrentUserId()
  let reminderId: string | null = null
  if (input.ship_date) {
    const reminder = await createReminder({
      title: `Kargo: ${input.recipient_name} — ${input.product_name}`,
      note: [input.address, input.phone].filter(Boolean).join(' · ') || null,
      due_date: input.ship_date,
    })
    reminderId = reminder.id
  }
  // Ürün kargoya girildiği an stoktan düşülür — durum ne olursa olsun
  // (kullanıcı isteği, 2026-12-22: "kargoya girdiğim ürünleri stoktan düşmen
  // lazım, birbiriyle bağlantılı çalışmalı"). Silinince geri eklenir.
  if (input.product_id && input.quantity > 0) {
    await recordStockMovement({
      product_id: input.product_id,
      movement_type: 'out',
      quantity: input.quantity,
      reason: 'Kargo kaydı',
      customer_id: input.customer_id ?? null,
      note: `${input.recipient_name} adresine kargo`,
    })
  }
  return offlineInsert<CargoShipment>(
    'cargo_shipments',
    { ...input, created_by: createdBy, reminder_id: reminderId },
    `Kargo: ${input.recipient_name}`,
  )
}

export async function updateCargoShipment(id: string, input: Partial<CargoShipmentInput>): Promise<CargoShipment> {
  return offlineUpdate<CargoShipment>('cargo_shipments', id, { ...input }, 'Kargo güncelleme')
}

/**
 * "Gönderildi" olarak işaretlemek — sadece durum değişir. Stok, kargo kaydı
 * girildiği an (createCargoShipment) zaten düşülüyor (2026-12-22).
 */
export async function markCargoShipped(shipment: CargoShipment): Promise<CargoShipment> {
  return offlineUpdate<CargoShipment>(
    'cargo_shipments',
    shipment.id,
    { status: 'gonderildi' as CargoStatus, shipped_at: new Date().toISOString() },
    'Kargo gönderildi işaretleme',
  )
}

export async function updateCargoShipmentStatus(id: string, status: CargoStatus): Promise<CargoShipment> {
  return offlineUpdate<CargoShipment>('cargo_shipments', id, { status }, 'Kargo durumu güncelleme')
}

/** "Gönderildi" durumundan geri dönüş — sadece durum; stok kayıtla birlikte düşülmüş durumda kalır. */
export async function revertCargoShipped(shipment: CargoShipment, status: CargoStatus): Promise<CargoShipment> {
  return offlineUpdate<CargoShipment>(
    'cargo_shipments',
    shipment.id,
    { status, shipped_at: null },
    'Kargo durumu geri alma',
  )
}

/**
 * Henüz gönderilmemiş bir kargo silinince (iptal) stoktan düşülen ürün geri
 * eklenir. Gönderilmiş bir kargonun kaydını silmek sadece listeyi temizler —
 * ürün gerçekten gitti, stoğa dönmez. Düzenlemede ürün kargodan çıkarılınca
 * returnStock: true ile her durumda geri eklenir.
 */
export async function deleteCargoShipment(
  shipment: CargoShipment,
  { returnStock = shipment.status !== 'gonderildi' }: { returnStock?: boolean } = {},
): Promise<void> {
  if (returnStock && shipment.product_id && shipment.quantity > 0) {
    await recordStockMovement({
      product_id: shipment.product_id,
      movement_type: 'return',
      quantity: shipment.quantity,
      reason: 'Kargo kaydı silindi',
      customer_id: shipment.customer_id,
      note: `${shipment.recipient_name} kargosu silindi — stoğa geri eklendi`,
    })
  }
  if (shipment.reminder_id) {
    await deleteReminder(shipment.reminder_id).catch(() => {})
  }
  return offlineDelete('cargo_shipments', shipment.id, 'Kargo silme')
}

/** Kargonun gönderim tarihi değiştiğinde bağlı hatırlatmanın tarihini de günceller. */
export async function syncCargoReminderDate(reminderId: string, dueDate: string): Promise<void> {
  await updateReminder(reminderId, { due_date: dueDate })
}
