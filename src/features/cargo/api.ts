import { supabase } from '@/lib/supabaseClient'
import { offlineInsert, offlineUpdate, offlineDelete, getCurrentUserId } from '@/lib/offlineMutation'
import { createReminder, updateReminder, deleteReminder } from '@/features/reminders/api'
import { recordStockMovement } from '@/features/stock/api'
import { createSale, deleteSale, updateSale } from '@/features/sales/api'
import { updateCustomerFields } from '@/features/customers/api'
import { createPayment, deletePayment } from '@/features/payments/api'
import { ensureVisitCustomer } from '@/features/doctorVisits/linkCustomer'
import type { CargoShipment, CargoStatus, Sale } from '@/types/database'
import { applyCargoToCount, revertCargoFromCount } from './countLink'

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
  sales_rep_id?: string | null
  payment_due?: string | null
  /** Doktorun elle girilen önceki bakiyesi (kargonun her kaleminde aynı) */
  previous_balance?: number | null
  /** Kalemin birim fiyatı — cariye işlenen satışın fiyatı (elle girilir) */
  unit_price?: number | null
}

const todayIso = () => new Date().toLocaleDateString('en-CA')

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
 * Kargodaki doktoru Cari Kart'la eşleştirir, yoksa yeni kart açar (kullanıcı isteği, 2026-12-22: "yeni doktor
 * eklediğimde bağlantılı gitsin cari ve stokla"). Eşleşme kuralı ziyaret raporlarıyla aynı (bkz. linkCustomer.ts).
 */
export async function ensureCargoCustomer(input: {
  customer_id?: string | null
  recipient_name: string
  phone?: string | null
  address?: string | null
  sales_rep_id?: string | null
}): Promise<string | null> {
  if (input.customer_id) return input.customer_id
  const found = await ensureVisitCustomer(input.recipient_name, input.phone, input.sales_rep_id, todayIso(), {
    tag: 'kargo',
    source: 'kargo kaydı',
    address: input.address,
  })
  return found?.id ?? null
}

/** Vade girildiyse doktorun cari kartındaki "Ödeme Vadesi" de güncellenir. */
async function syncCustomerDue(customerId: string | null | undefined, due: string | null | undefined) {
  if (customerId && due) await updateCustomerFields(customerId, { next_payment_due: due }).catch(() => {})
}

/**
 * Kargo kalemi = doktorun carisinde bir satış (2026-12-22). Ürün stoktan bu satış üzerinden düşer (createSale →
 * record_stock_movement), böylece Cari Kart, satışlar ve stok aynı kayda bağlı kalır. Doktor yoksa (eşleşme/kart
 * açılamazsa) eski yol: sadece stok çıkışı.
 */
async function bookItem(input: CargoShipmentInput & { customer_id: string | null }): Promise<string | null> {
  if (!input.product_id || input.quantity <= 0) return null
  const saleId = await bookItemStock(input)
  // O günkü sayımdan da düşülür, notuna doktor yazılır (bkz. countLink.ts)
  await applyCargoToCount(countRef(input)).catch(() => {})
  return saleId
}

const countRef = (x: { product_id?: string | null; quantity: number; ship_date?: string | null; recipient_name: string }) => ({
  productId: x.product_id,
  qty: x.quantity,
  date: x.ship_date || todayIso(),
  name: x.recipient_name,
})

async function bookItemStock(input: CargoShipmentInput & { customer_id: string | null }): Promise<string | null> {
  if (!input.product_id) return null
  if (input.customer_id) {
    const sale = await createSale({
      type: 'sale',
      customer_id: input.customer_id,
      sales_rep_id: input.sales_rep_id ?? null,
      product_id: input.product_id,
      product_name: input.product_name,
      quantity: input.quantity,
      unit_price: input.unit_price ?? 0,
      sale_date: input.ship_date || todayIso(),
      note: 'Kargo',
      movement_note: `${input.recipient_name} — kargo`,
    })
    return sale.id
  }
  await recordStockMovement({
    product_id: input.product_id,
    movement_type: 'out',
    quantity: input.quantity,
    reason: 'Kargo kaydı',
    note: `${input.recipient_name} adresine kargo`,
  })
  return null
}

/** Kalemin stok/cari etkisini geri alır: bağlı satış silinir (stok geri gelir), eski kayıtlarda iade hareketi. */
async function unbookItem(sh: CargoShipment): Promise<void> {
  // İptal edilen kalemin tahsilatı da kalkar
  if (sh.payment_id) await deletePayment(sh.payment_id).catch(() => {})
  // Sayımdan düşülen adet geri eklenir, nottaki doktor satırı silinir
  await revertCargoFromCount(countRef(sh)).catch(() => {})
  if (sh.sale_id) {
    await deleteSale(sh.sale_id)
    return
  }
  if (sh.product_id && sh.quantity > 0) {
    await recordStockMovement({
      product_id: sh.product_id,
      movement_type: 'return',
      quantity: sh.quantity,
      reason: 'Kargo kaydı silindi',
      customer_id: sh.customer_id,
      note: `${sh.recipient_name} kargosu — stoğa geri eklendi`,
    })
  }
}

/** Kalemin tutarı (adet × birim fiyat) */
export const cargoItemAmount = (sh: Pick<CargoShipment, 'quantity' | 'unit_price'>) => sh.quantity * Number(sh.unit_price ?? 0)

/** Kalem için ödenen tutar — tahsilat yoksa 0; eski kayıtlarda tutar yazılmamışsa tamamı ödendi sayılır */
export const cargoItemPaid = (sh: Pick<CargoShipment, 'quantity' | 'unit_price' | 'payment_id' | 'paid_amount'>) =>
  sh.payment_id ? Number(sh.paid_amount ?? cargoItemAmount(sh)) : 0

export type CargoPayState = 'paid' | 'unpaid' | 'partial'
export function cargoPayState(sh: Pick<CargoShipment, 'quantity' | 'unit_price' | 'payment_id' | 'paid_amount'>): CargoPayState {
  const paid = cargoItemPaid(sh)
  if (paid <= 0) return 'unpaid'
  return paid + 0.005 >= cargoItemAmount(sh) ? 'paid' : 'partial'
}

/**
 * Yeni kargo kalemi. Gönderim tarihi girilirse Hatırlatmalar'da (dolayısıyla Ajanda'da) görünsün diye bağlı bir
 * hatırlatma da oluşturuluyor. Ürün kayıt anında stoktan düşer ve doktorun carisine satış olarak işlenir
 * (kullanıcı isteği, 2026-12-22: "kargoya girdiğim ürünleri stoktan düşmen lazım, birbiriyle bağlantılı çalışmalı").
 * paidAmount verilirse o tutar kadar tahsilat da cariye yazılır (tamamı ya da kısmi ödeme).
 */
export async function createCargoShipment(input: CargoShipmentInput, opts: { paidAmount?: number } = {}): Promise<CargoShipment> {
  const createdBy = await getCurrentUserId()
  const customerId = await ensureCargoCustomer(input)
  let reminderId: string | null = null
  if (input.ship_date) {
    const reminder = await createReminder({
      title: `Kargo: ${input.recipient_name} — ${input.product_name}`,
      note: [input.address, input.phone].filter(Boolean).join(' · ') || null,
      due_date: input.ship_date,
    })
    reminderId = reminder.id
  }
  const saleId = await bookItem({ ...input, customer_id: customerId })
  await syncCustomerDue(customerId, input.payment_due)
  const created = await offlineInsert<CargoShipment>(
    'cargo_shipments',
    { ...input, customer_id: customerId, sale_id: saleId, created_by: createdBy, reminder_id: reminderId },
    `Kargo: ${input.recipient_name}`,
  )
  return opts.paidAmount ? setCargoItemPayment({ ...created, payment_id: null }, opts.paidAmount) : created
}

async function fetchSale(id: string): Promise<Sale | null> {
  const { data } = await supabase.from('sales').select('*').eq('id', id).maybeSingle()
  return (data as Sale | null) ?? null
}

/**
 * Var olan kalemi düzenler; ürün/adet/fiyat/doktor değişirse stok, cari satış ve (ödendiyse) tahsilat da
 * düzeltilir: adet/fiyat değişince bağlı satış güncellenir (adet farkı kadar stok hareketiyle), ürün ya da doktor
 * değişince eski satış silinip yenisi açılır. Satışı olmayan eski kalemlere fiyat girilince stoğa tekrar
 * dokunmadan cariye satış olarak eklenir (stok o kalemde zaten düşülmüştü).
 */
export async function updateCargoItem(sh: CargoShipment, input: CargoShipmentInput, opts: { paidAmount?: number } = {}): Promise<CargoShipment> {
  const customerId = await ensureCargoCustomer(input)
  const productChanged = (input.product_id ?? null) !== (sh.product_id ?? null)
  const customerChanged = (customerId ?? null) !== (sh.customer_id ?? null)
  const price = Number(input.unit_price ?? 0)
  let saleId = sh.sale_id
  if (productChanged || (customerChanged && sh.sale_id)) {
    await unbookItem({ ...sh, payment_id: null })
    saleId = await bookItem({ ...input, customer_id: customerId })
  } else if (sh.sale_id) {
    const patch: Partial<Pick<Sale, 'quantity' | 'unit_price'>> = {}
    if (input.quantity !== sh.quantity) patch.quantity = input.quantity
    if (price !== Number(sh.unit_price ?? 0)) patch.unit_price = price
    if (Object.keys(patch).length) {
      const sale = await fetchSale(sh.sale_id)
      if (sale) await updateSale(sale, patch)
    }
  } else {
    if (input.quantity !== sh.quantity && sh.product_id) {
      const d = input.quantity - sh.quantity
      await recordStockMovement({
        product_id: sh.product_id,
        movement_type: d > 0 ? 'out' : 'return',
        quantity: Math.abs(d),
        reason: 'Kargo düzenlendi — miktar farkı',
        note: input.recipient_name,
      })
    }
    if (customerId && price > 0) {
      const sale = await offlineInsert<Sale>(
        'sales',
        {
          type: 'sale',
          customer_id: customerId,
          sales_rep_id: input.sales_rep_id ?? null,
          product_id: input.product_id ?? null,
          product_name: input.product_name,
          quantity: input.quantity,
          unit_price: price,
          sale_date: input.ship_date || todayIso(),
          note: 'Kargo',
          created_by: await getCurrentUserId(),
        },
        `Kargo satışı: ${input.product_name}`,
      )
      saleId = sale.id
    }
  }
  // Aynı ürün kaldıysa adet/tarih/isim değişince sayımdaki kargo satırı da yenilenir
  const relinked = productChanged || (customerChanged && sh.sale_id)
  if (!relinked && (input.quantity !== sh.quantity || (input.ship_date || null) !== (sh.ship_date || null) || input.recipient_name !== sh.recipient_name)) {
    if (await revertCargoFromCount(countRef(sh)).catch(() => false)) await applyCargoToCount(countRef(input)).catch(() => {})
  }
  if (saleId && !productChanged && (input.sales_rep_id ?? null) !== (sh.sales_rep_id ?? null)) {
    await offlineUpdate('sales', saleId, { sales_rep_id: input.sales_rep_id ?? null }, 'Kargo satış temsilcisi')
  }
  await syncCustomerDue(customerId, input.payment_due)
  let saved = await offlineUpdate<CargoShipment>(
    'cargo_shipments',
    sh.id,
    { ...input, customer_id: customerId, sale_id: saleId },
    'Kargo güncelleme',
  )
  saved = { ...sh, ...saved }
  // Ödenen tutar değiştiyse ya da doktor değiştiyse tahsilat yeniden yazılır
  const current = cargoItemPaid(sh)
  const wanted = opts.paidAmount ?? current
  if (Math.abs(wanted - current) > 0.005 || (customerChanged && current > 0)) {
    saved = await setCargoItemPayment(saved, wanted)
  }
  return saved
}

/**
 * Kalemin ödenen tutarını ayarlar (kullanıcı isteği, 2026-12-24: "ödendi / ödenmedi / kalan bakiye"). Eski
 * tahsilat silinir, tutar > 0 ise o tutar kadar yeni tahsilat doktorun carisine yazılır (Tahsilatlar ve Cari Kart'ta
 * görünür). Tutar kalemin toplamını geçemez. Böylece kargodaki kalan bakiye ile carideki bakiye aynı kayıtlardan
 * hesaplanır.
 */
export async function setCargoItemPayment(sh: CargoShipment, amount: number): Promise<CargoShipment> {
  const total = cargoItemAmount(sh)
  const next = Math.max(0, Math.min(Math.round(amount * 100) / 100, total))
  if (next > 0) {
    if (!sh.customer_id) throw new Error('Ödeme için doktor (Cari Kart) seçilmeli')
    if (total <= 0) throw new Error(`${sh.product_name} için önce fiyat girin`)
  }
  if (sh.payment_id) await deletePayment(sh.payment_id).catch(() => {})
  let paymentId: string | null = null
  if (next > 0) {
    const payment = await createPayment({
      customer_id: sh.customer_id!,
      amount: next,
      payment_method: 'havale',
      description: `Kargo: ${sh.product_name} × ${sh.quantity}${next < total ? ' (kısmi ödeme)' : ''}`,
      paid_at: new Date().toISOString(),
      sales_rep_id: sh.sales_rep_id ?? null,
    })
    paymentId = payment.id
  }
  const patch = { payment_id: paymentId, paid_amount: paymentId ? next : null }
  const saved = await offlineUpdate<CargoShipment>('cargo_shipments', sh.id, patch, 'Kargo ödeme')
  await syncCargoDueReminder(sh).catch(() => {})
  return { ...sh, ...saved, ...patch }
}

/** Tamamı ödendi / hiç ödenmedi kısayolu */
export function setCargoItemPaid(sh: CargoShipment, paid: boolean): Promise<CargoShipment> {
  return setCargoItemPayment(sh, paid ? cargoItemAmount(sh) : 0)
}

export async function updateCargoShipment(id: string, input: Partial<CargoShipmentInput>): Promise<CargoShipment> {
  return offlineUpdate<CargoShipment>('cargo_shipments', id, { ...input }, 'Kargo güncelleme')
}

/**
 * "Gönderildi" olarak işaretlemek — sadece durum değişir. Stok, kargo kaydı
 * girildiği an (createCargoShipment) zaten düşülüyor (2026-12-22).
 */
export async function markCargoShipped(shipment: CargoShipment): Promise<CargoShipment> {
  // Carideki bağlı satış da "kargoya verildi" sayılır — Bekleyen Ürünler'de gönderilmemiş görünmesin
  if (shipment.sale_id) {
    await offlineUpdate('sales', shipment.sale_id, { shipped_quantity: shipment.quantity, shipped_at: new Date().toISOString() }, 'Kargo satışı gönderildi')
  }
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
  if (shipment.sale_id) {
    await offlineUpdate('sales', shipment.sale_id, { shipped_quantity: 0, shipped_at: null }, 'Kargo satışı gönderim geri alındı')
  }
  return offlineUpdate<CargoShipment>(
    'cargo_shipments',
    shipment.id,
    { status, shipped_at: null },
    'Kargo durumu geri alma',
  )
}

/**
 * Henüz gönderilmemiş bir kargo silinince (iptal) ürün stoğa geri eklenir ve carideki satış kaldırılır.
 * Gönderilmiş bir kargonun kaydını silmek sadece listeyi temizler — ürün gerçekten gitti, satış ve stok
 * yerinde kalır. Düzenlemede ürün kargodan çıkarılınca returnStock: true ile her durumda geri alınır.
 */
export async function deleteCargoShipment(
  shipment: CargoShipment,
  { returnStock = shipment.status !== 'gonderildi' }: { returnStock?: boolean } = {},
): Promise<void> {
  if (returnStock) await unbookItem(shipment)
  if (shipment.reminder_id) {
    await deleteReminder(shipment.reminder_id).catch(() => {})
  }
  await offlineDelete('cargo_shipments', shipment.id, 'Kargo silme')
  await syncCargoDueReminder(shipment).catch(() => {})
}

/** Kargonun gönderim tarihi değiştiğinde bağlı hatırlatmanın tarihini de günceller. */
export async function syncCargoReminderDate(reminderId: string, dueDate: string): Promise<void> {
  await updateReminder(reminderId, { due_date: dueDate })
}

/**
 * Kargonun vade hatırlatması (kullanıcı isteği, 2026-12-24: "vade tarihi gelince hatırlatma yapsın"). Vade girilmiş ve
 * kalan bakiyesi olan kargo için o tarihte bir hatırlatma tutulur — bildirim zilinde, Hatırlatmalar'da ve Ajanda'da
 * görünür. Bakiye kapanınca ya da vade silinince hatırlatma da silinir. Kargo = aynı alıcı + aynı gönderim tarihi.
 */
export async function syncCargoDueReminder(
  sample: Pick<CargoShipment, 'recipient_name' | 'ship_date'> & { due_reminder_id?: string | null },
): Promise<void> {
  let q = supabase.from('cargo_shipments').select('*').eq('recipient_name', sample.recipient_name)
  q = sample.ship_date ? q.eq('ship_date', sample.ship_date) : q.is('ship_date', null)
  const { data, error } = await q
  if (error) throw error
  const items = (data ?? []) as CargoShipment[]
  if (items.length === 0) {
    // Kargonun son kalemi silindiyse hatırlatması da kalkar
    if (sample.due_reminder_id) await deleteReminder(sample.due_reminder_id).catch(() => {})
    return
  }
  const due = items.find((i) => i.payment_due)?.payment_due ?? null
  const total = items.reduce((t, i) => t + cargoItemAmount(i), 0)
  const manual = items.find((i) => i.previous_balance != null)?.previous_balance
  const owed = manual != null ? Number(manual) : total
  const left = owed - items.reduce((t, i) => t + cargoItemPaid(i), 0)
  const existing = items.find((i) => i.due_reminder_id)?.due_reminder_id ?? null
  const money = (n: number) => `${n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺`

  if (due && left > 0.005) {
    const title = `Vade: ${sample.recipient_name} — kalan ${money(left)}`
    const note = items.map((i) => `${i.product_name} × ${i.quantity}`).join(', ')
    let id = existing
    if (id) await updateReminder(id, { title, note, due_date: due, is_done: false })
    else id = (await createReminder({ title, note, due_date: due })).id
    for (const i of items) {
      if (i.due_reminder_id !== id) await offlineUpdate('cargo_shipments', i.id, { due_reminder_id: id }, 'Kargo vade hatırlatması')
    }
  } else if (existing) {
    await deleteReminder(existing).catch(() => {})
    for (const i of items) {
      if (i.due_reminder_id) await offlineUpdate('cargo_shipments', i.id, { due_reminder_id: null }, 'Kargo vade hatırlatması')
    }
  }
}

/** Alıcı adının başında hep "Dr." olsun (kullanıcı isteği, 2026-12-24) — zaten varsa tekrar eklenmez */
export function withDr(name: string): string {
  const n = name.trim().replace(/\s+/g, ' ')
  if (!n) return n
  return /^(dr|doç|doc|prof|uzm|op)\b\.?/i.test(n) ? n.replace(/^dr\.?\s*/i, 'Dr. ') : `Dr. ${n}`
}
