import { supabase } from '@/lib/supabaseClient'
import { offlineInsert, offlineUpdate, offlineDelete, getCurrentUserId } from '@/lib/offlineMutation'
import { createReminder, updateReminder, deleteReminder } from '@/features/reminders/api'
import { recordStockMovement, createProductLot } from '@/features/stock/api'
import type { IncomingShipment, IncomingShipmentStatus } from '@/types/database'

export interface IncomingShipmentInput {
  supplier?: string | null
  waybill_no?: string | null
  product_id?: string | null
  product_name: string
  quantity: number
  lot_no?: string | null
  expiry_date?: string | null
  expected_date?: string | null
  note?: string | null
}

export async function fetchIncomingShipments(): Promise<IncomingShipment[]> {
  const { data, error } = await supabase
    .from('incoming_shipments')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as IncomingShipment[]
}

function shipmentLabel(input: Pick<IncomingShipmentInput, 'supplier' | 'product_name'>) {
  return input.supplier ? `${input.supplier} — ${input.product_name}` : input.product_name
}

/**
 * Beklenen geliş tarihi girilirse Hatırlatmalar/Ajanda'da da görünsün diye
 * bağlı bir hatırlatma açılır (Kargo panelindeki desen, bkz. cargo/api.ts).
 */
export async function createIncomingShipment(
  input: IncomingShipmentInput,
  status: IncomingShipmentStatus,
): Promise<IncomingShipment> {
  const createdBy = await getCurrentUserId()
  let reminderId: string | null = null
  if (input.expected_date && status !== 'teslim_alindi') {
    const reminder = await createReminder({
      title: `Gelecek ürün: ${shipmentLabel(input)} × ${input.quantity}`,
      note: input.waybill_no ? `İrsaliye/Fatura: ${input.waybill_no}` : null,
      due_date: input.expected_date,
    })
    reminderId = reminder.id
  }
  const row = await offlineInsert<IncomingShipment>(
    'incoming_shipments',
    { ...input, status: status === 'teslim_alindi' ? 'yolda' : status, created_by: createdBy, reminder_id: reminderId },
    `Gelen ürün: ${input.product_name}`,
  )
  // Doğrudan "Teslim alındı" olarak girilen kayıt da stoğa aynı yoldan eklenir.
  if (status === 'teslim_alindi') return markIncomingReceived(row)
  return row
}

export async function updateIncomingShipment(id: string, input: Partial<IncomingShipmentInput>): Promise<IncomingShipment> {
  return offlineUpdate<IncomingShipment>('incoming_shipments', id, { ...input }, 'Gelen ürün güncelleme')
}

/**
 * "Teslim alındı" — ürün bağlıysa stoğa gerçek bir GİRİŞ hareketi yapılır
 * (CLAUDE.md: current_quantity yalnız record_stock_movement ile değişir).
 * Lot no ya da SKT girildiyse önce yeni bir parti (product_lots) açılır ve
 * giriş o partiye yazılır; parti id'si geri alma için kayıtta saklanır.
 */
export async function markIncomingReceived(shipment: IncomingShipment): Promise<IncomingShipment> {
  let lotId: string | null = shipment.lot_id
  if (shipment.product_id) {
    if (!lotId && (shipment.lot_no || shipment.expiry_date)) {
      const lot = await createProductLot({
        product_id: shipment.product_id,
        lot_no: shipment.lot_no,
        expiry_date: shipment.expiry_date,
        supplier: shipment.supplier,
      })
      lotId = lot.id
    }
    await recordStockMovement({
      product_id: shipment.product_id,
      movement_type: 'in',
      quantity: shipment.quantity,
      reason: 'Ürün sevkiyatı teslim alındı',
      lot_id: lotId,
      note: [shipment.supplier, shipment.waybill_no && `İrsaliye/Fatura: ${shipment.waybill_no}`]
        .filter(Boolean)
        .join(' · ') || null,
    })
  }
  if (shipment.reminder_id) await deleteReminder(shipment.reminder_id).catch(() => {})
  return offlineUpdate<IncomingShipment>(
    'incoming_shipments',
    shipment.id,
    { status: 'teslim_alindi' as IncomingShipmentStatus, received_at: new Date().toISOString(), lot_id: lotId, reminder_id: null },
    'Gelen ürün teslim alındı',
  )
}

/** "Teslim alındı"dan geri dönüş — eklenen stok aynı partiden geri düşülür. */
export async function revertIncomingReceived(
  shipment: IncomingShipment,
  status: IncomingShipmentStatus,
): Promise<IncomingShipment> {
  if (shipment.product_id) {
    await recordStockMovement({
      product_id: shipment.product_id,
      movement_type: 'out',
      quantity: shipment.quantity,
      reason: 'Sevkiyat teslim alma geri alındı',
      lot_id: shipment.lot_id,
      note: shipment.supplier,
    })
  }
  return offlineUpdate<IncomingShipment>(
    'incoming_shipments',
    shipment.id,
    { status, received_at: null },
    'Gelen ürün durumu geri alma',
  )
}

export async function updateIncomingStatus(id: string, status: IncomingShipmentStatus): Promise<IncomingShipment> {
  return offlineUpdate<IncomingShipment>('incoming_shipments', id, { status }, 'Gelen ürün durumu güncelleme')
}

/** Silme stoğa dokunmaz — teslim alınmış bir kaydın stok girişi korunur (hareket geçmişinde kalır). */
export async function deleteIncomingShipment(shipment: IncomingShipment): Promise<void> {
  if (shipment.reminder_id) await deleteReminder(shipment.reminder_id).catch(() => {})
  return offlineDelete('incoming_shipments', shipment.id, 'Gelen ürün silme')
}

export async function syncIncomingReminderDate(reminderId: string, dueDate: string): Promise<void> {
  await updateReminder(reminderId, { due_date: dueDate })
}
