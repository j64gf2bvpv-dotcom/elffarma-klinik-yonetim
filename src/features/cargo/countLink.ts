import { supabase } from '@/lib/supabaseClient'
import { offlineUpdate } from '@/lib/offlineMutation'

/**
 * Kargo ↔ günlük sayım bağlantısı (kullanıcı isteği, 2026-12-25: "kargo kısmından girilen ürün otomatik o günkü
 * sayımdan düşülsün, not kısmına doktor bilgileri yazılsın; sildiğimde geri yerine konulsun").
 *
 * Kargo kaleminin gönderim tarihindeki sayımda o ürünün satırı:
 *  - "Bugün Sayılan" Tam Paket rakamı girilmişse adet kadar azaltılır (stok kargo satışıyla zaten düştüğü için
 *    sayım tamamlanınca aynı adet ikinci kez düşmez; tamamlanmış sayımda da rakam canlı stokla aynı kalır).
 *    Rakam girilmemişse dokunulmaz — boş kutu zaten canlı stoğu (kargo düşülmüş hâlini) gösterir.
 *  - Notuna "Dr. X — n adet kargo" satırı eklenir. Bu satır aynı zamanda işaret: geri alırken sadece notunda bu
 *    satır bulunan kalemlerin adedi sayıma geri eklenir (bağlantıdan önce girilmiş eski kargolar etkilenmez).
 */
const SEP = ' · '

export const cargoCountLine = (name: string, qty: number) => `${name.trim()} — ${qty} adet kargo`

async function findCountItem(productId: string, date: string) {
  const { data: count } = await supabase.from('stock_counts').select('id').eq('count_date', date).maybeSingle()
  if (!count) return null
  const { data: item } = await supabase
    .from('stock_count_items')
    .select('id, counted_quantity, note')
    .eq('stock_count_id', count.id)
    .eq('product_id', productId)
    .maybeSingle()
  return item as { id: string; counted_quantity: number | null; note: string | null } | null
}

const splitNote = (note: string | null) => (note ?? '').split(SEP).map((s) => s.trim()).filter(Boolean)

/** Kargo kalemini sayıma işler: adet düşülür, nota doktor satırı eklenir. */
export async function applyCargoToCount(p: { productId: string | null | undefined; qty: number; date: string; name: string }): Promise<void> {
  if (!p.productId || p.qty <= 0) return
  const item = await findCountItem(p.productId, p.date)
  if (!item) return
  const patch: { note: string; counted_quantity?: number } = {
    note: [...splitNote(item.note), cargoCountLine(p.name, p.qty)].join(SEP),
  }
  if (item.counted_quantity != null) patch.counted_quantity = Math.max(0, item.counted_quantity - p.qty)
  await offlineUpdate('stock_count_items', item.id, patch, 'Sayım: kargo düşüldü')
}

/** Kargo kalemini sayımdan geri alır (silme/düzenleme). İşlenmiş değilse false döner, hiçbir şeye dokunmaz. */
export async function revertCargoFromCount(p: { productId: string | null | undefined; qty: number; date: string; name: string }): Promise<boolean> {
  if (!p.productId || p.qty <= 0) return false
  const item = await findCountItem(p.productId, p.date)
  if (!item) return false
  const lines = splitNote(item.note)
  const idx = lines.indexOf(cargoCountLine(p.name, p.qty))
  if (idx < 0) return false
  lines.splice(idx, 1)
  const patch: { note: string | null; counted_quantity?: number } = { note: lines.join(SEP) || null }
  if (item.counted_quantity != null) patch.counted_quantity = item.counted_quantity + p.qty
  await offlineUpdate('stock_count_items', item.id, patch, 'Sayım: kargo geri eklendi')
  return true
}
