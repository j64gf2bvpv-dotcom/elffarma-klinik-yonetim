import { supabase } from '@/lib/supabaseClient'
import { offlineDelete, offlineInsert } from '@/lib/offlineMutation'
import type { EdenredStatement } from '@/types/database'

/** Bütün yüklenen dökümler (2026-12-01: yüklemeler birikir, tarihe göre ayrılmaz) */
export async function fetchEdenredStatements(): Promise<EdenredStatement[]> {
  const { data, error } = await supabase
    .from('edenred_statements')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as EdenredStatement[]
}

export async function createEdenredStatement(input: Pick<EdenredStatement, 'statement_date' | 'file_name' | 'headers' | 'rows'>) {
  return offlineInsert<EdenredStatement>('edenred_statements', { ...input }, `Edenred dökümü ${input.statement_date}`)
}

export async function deleteEdenredStatement(id: string) {
  return offlineDelete('edenred_statements', id, 'Edenred dökümü silme')
}

const fold = (s: string) =>
  s.toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').trim()

const cellText = (v: unknown) => (v == null ? '' : String(v).replace(/\s+/g, ' ').trim())

/** "1.234,56 TL", "1234.5", 12 → sayı */
export function trNumber(v: unknown): number | null {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null
  let t = cellText(v).replace(/[^\d,.-]/g, '')
  if (!t || !/\d/.test(t)) return null
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.')
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '')
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

const PERSON = /ad\s*soyad|adi\s*soyadi|personel|kart\s*sahib|kullanici|calisan|surucu|isim|^ad$|uye|musteri\s*ad/
const PLATE = /plaka/
const CARD = /kart\s*(no|numara)|kart$/
const AMOUNT = /tutar|toplam|net|odenecek|yukleme|bakiye|amount/
const DATE = /tarih|date/

/** Excel / yapıştırılan tablodan başlık satırını bulur; başlık + dolu satırlar döner. */
export function extractTable(matrix: unknown[][]): { headers: string[]; rows: (string | number)[][] } | null {
  const rows = matrix.filter((r) => r.some((c) => cellText(c)))
  if (!rows.length) return null
  const score = (r: unknown[]) => {
    const h = r.map((c) => fold(cellText(c)))
    const filled = h.filter(Boolean).length
    const known = h.filter((c) => PERSON.test(c) || PLATE.test(c) || CARD.test(c) || AMOUNT.test(c) || DATE.test(c)).length
    return filled >= 2 ? known * 10 + filled : 0
  }
  let hi = 0
  for (let i = 1; i < Math.min(rows.length, 15); i++) if (score(rows[i]) > score(rows[hi])) hi = i
  const width = Math.max(...rows.map((r) => r.length))
  const rawHead = [...Array(width).keys()].map((i) => cellText(rows[hi][i]))
  // Tamamen boş sütunlar atılır
  const body = rows.slice(hi + 1)
  const keep = rawHead.map((h, i) => !!h || body.some((r) => cellText(r[i]))).map((k, i) => (k ? i : -1)).filter((i) => i >= 0)
  const headers = keep.map((i) => rawHead[i] || `Sütun ${i + 1}`)
  const out = body
    .map((r) => keep.map((i) => (typeof r[i] === 'number' ? (r[i] as number) : cellText(r[i]))))
    // "Genel Toplam" gibi özet satırları personel listesine karışmasın
    .filter((r) => r.some((c) => c !== '') && !r.some((c) => typeof c === 'string' && /^(genel\s*)?toplam\b/i.test(c)))
  return { headers, rows: out }
}

export interface EdenredColumns {
  person: number
  plate: number
  card: number
  amount: number
  date: number
  /** Alınan yakıt miktarı (litre) */
  qty: number
}

export function detectColumns(headers: string[]): EdenredColumns {
  const h = headers.map(fold)
  const find = (re: RegExp, not?: RegExp) => h.findIndex((x) => re.test(x) && !(not && not.test(x)))
  const amountIdx = (() => {
    const exact = h.findIndex((x) => /tutar/.test(x) && !/birim|kdv/.test(x))
    return exact >= 0 ? exact : find(AMOUNT, /birim|kdv|tarih/)
  })()
  return {
    person: find(PERSON, /firma|sirket|istasyon|bayi|urun/),
    plate: find(PLATE),
    card: find(CARD),
    amount: amountIdx,
    date: find(DATE),
    qty: find(/miktar|litre|^lt$|^lt\b/, /tutar|fiyat/),
  }
}

/** Excel tarih hücresi → yyyy-MM-dd */
export function cellDate(v: unknown): string | null {
  const pad = (n: number) => String(n).padStart(2, '0')
  if (typeof v === 'number' && v > 20000 && v < 80000) {
    const d = new Date(Math.round((v - 25569) * 864e5))
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
  }
  const m = cellText(v).match(/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/)
  if (m) return `${m[3].length === 2 ? `20${m[3]}` : m[3]}-${pad(Number(m[2]))}-${pad(Number(m[1]))}`
  const iso = cellText(v).match(/(\d{4})-(\d{2})-(\d{2})/)
  return iso ? `${iso[1]}-${iso[2]}-${iso[3]}` : null
}

export function cellDisplay(v: string | number, isDate: boolean): string {
  if (isDate) {
    const d = cellDate(v)
    if (d && typeof v === 'number') return d.split('-').reverse().join('.')
  }
  if (typeof v === 'number') return v.toLocaleString('tr-TR', { maximumFractionDigits: 2 })
  return v
}

/**
 * Plakayı "06 MVH 348" düzenine getirir: il kodu, harfler, rakamlar arası birer boşluk (kullanıcı isteği, 2026-12-01).
 * Tanınmayan yazımlar olduğu gibi (büyük harfle) bırakılır.
 */
export function formatPlate(p: unknown): string {
  const raw = String(p ?? '').replace(/[\s-]+/g, '').toLocaleUpperCase('tr-TR')
  const m = raw.match(/^(\d{2})([A-ZÇĞİÖŞÜ]{1,3})(\d{2,5})$/)
  return m ? `${m[1]} ${m[2]} ${m[3]}` : String(p ?? '').trim().toLocaleUpperCase('tr-TR')
}
