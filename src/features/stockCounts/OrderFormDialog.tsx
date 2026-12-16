import * as React from 'react'
import { format } from 'date-fns'
import { FileText, ImageDown, Loader2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useSalesReps } from '@/features/salesReps/hooks'

/**
 * ELF FARMA "Medikal Estetik / Ürün Sipariş Formu" — kâğıt formun birebir
 * doldurulabilir hâli (kullanıcı isteği, 2026-12-16: "form aynı kalsın", sadece
 * Sappire Vitapep + Polyboost Vola eklendi). Günlük Sayım ekranından açılır,
 * PNG olarak dışa aktarılır. Kayıt tutmaz — sadece doldur/indir.
 */
const PRODUCTS = [
  'BVRS PL',
  'Fillicia',
  'Mixo Light',
  'Mixo Deep',
  'Mixo Volume',
  'Sapphire PDRN',
  'Sapphire Slim',
  'Elesir Colin',
  'Elesir Lux',
  'NADH',
  'BVRS AMC',
  'BVRS HAMO',
  'Sappire Vitapep',
  'Polyboost Vola',
]
const PAYMENTS = ['Nakit', 'Havale/EFT', 'Kart', 'Vadeli'] as const

type Row = { name: string; qty: string; price: string }
type FormState = {
  date: string
  no: string
  doctor: string
  tc: string
  phone: string
  clinic: string
  city: string
  address: string
  rep: string
  region: string
  rows: Row[]
  payment: string[]
  term: string
  promo: string
  notes: string
}

function emptyForm(): FormState {
  return {
    date: format(new Date(), 'dd.MM.yyyy'),
    no: '',
    doctor: '',
    tc: '',
    phone: '',
    clinic: '',
    city: '',
    address: '',
    rep: '',
    region: '',
    rows: [...PRODUCTS.map((name) => ({ name, qty: '', price: '' })), { name: '', qty: '', price: '' }],
    payment: [],
    term: '',
    promo: '',
    notes: '',
  }
}

const num = (s: string) => {
  const n = Number(s.replace(/\./g, '').replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}
const money = (n: number) => (n ? n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '')

const DARK = '#2b2f36'
const LINE = '#c9ccd1'

/** Kutu içinde başlık + yazılabilir alan; dışa aktarırken düz yazıya dönüşür (PNG'de net çıksın). */
function Field({
  label,
  value,
  onChange,
  exporting,
  multiline,
  height = 46,
  list,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  exporting: boolean
  multiline?: boolean
  height?: number
  list?: string
}) {
  const common = 'w-full bg-transparent text-[13px] text-[#111] outline-none'
  return (
    <div className="flex flex-col border px-2 pt-1 pb-1" style={{ borderColor: LINE, minHeight: height }}>
      <span className="text-[10px] font-semibold tracking-wide text-[#555] uppercase">{label}</span>
      {exporting ? (
        <div className={`${common} whitespace-pre-wrap break-words`} style={{ minHeight: 18 }}>{value}</div>
      ) : multiline ? (
        <textarea className={`${common} flex-1 resize-none`} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={common} value={value} list={list} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  )
}

function SectionBar({ no, title }: { no: string; title: string }) {
  return (
    <div className="mt-3 flex items-center gap-2 px-2 py-1 text-[12px] font-bold tracking-wider text-white" style={{ background: DARK }}>
      <span>{no}</span>
      <span>{title}</span>
    </div>
  )
}

export function OrderFormDialog() {
  const [open, setOpen] = React.useState(false)
  const [f, setF] = React.useState<FormState>(emptyForm)
  const [exporting, setExporting] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const { data: reps = [] } = useSalesReps()

  // Sipariş Tarihi her zaman BUGÜN olmalı (kullanıcı isteği, 2026-12-17:
  // "güncel tarihi günlük olarak yaz, ben unutursam düzelt") — program gün
  // boyu/gece açık kalsa bile form her açılışta, açıkken de gün dönünce ve
  // PNG alınırken bugünün tarihine çekiliyor.
  const today = () => format(new Date(), 'dd.MM.yyyy')
  React.useEffect(() => {
    if (!open) return
    const sync = () => setF((s) => (s.date === today() ? s : { ...s, date: today() }))
    sync()
    const t = window.setInterval(sync, 60_000)
    return () => window.clearInterval(t)
  }, [open])

  const set = <K extends keyof FormState>(k: K) => (v: FormState[K]) => setF((s) => ({ ...s, [k]: v }))
  const setRow = (i: number, patch: Partial<Row>) =>
    setF((s) => ({ ...s, rows: s.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)) }))
  const total = f.rows.reduce((t, r) => t + num(r.qty) * num(r.price), 0)

  async function exportPng() {
    setF((s) => (s.date === today() ? s : { ...s, date: today() }))
    setExporting(true)
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    try {
      const node = ref.current
      if (!node) return
      const { default: html2canvas } = await import('html2canvas-pro')
      const canvas = await html2canvas(node, { backgroundColor: '#ffffff', scale: 3 })
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'))
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      const who = f.doctor.trim().replace(/\s+/g, '-') || 'form'
      a.download = `siparis-formu-${who}-${f.date.replace(/\./g, '-')}.png`
      a.click()
      URL.revokeObjectURL(url)
    } finally {
      setExporting(false)
    }
  }

  const cell = 'border px-2 py-[3px] text-[13px] text-[#111]'
  const cellInput = 'w-full bg-transparent text-right tabular-nums outline-none'

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <FileText /> Sipariş Formu
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[94vh] max-w-[860px] overflow-y-auto sm:max-w-[860px]">
        <DialogHeader>
          <DialogTitle>Ürün Sipariş Formu</DialogTitle>
          <DialogDescription>Formu doldurun, PNG olarak indirin.</DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => setF(emptyForm())}>
            <RotateCcw /> Temizle
          </Button>
          <Button type="button" onClick={exportPng} disabled={exporting}>
            {exporting ? <Loader2 className="animate-spin" /> : <ImageDown />} PNG Olarak Dışa Aktar
          </Button>
        </div>

        <datalist id="order-form-reps">
          {reps.filter((r) => r.is_active !== false).map((r) => (
            <option key={r.id} value={r.name} />
          ))}
        </datalist>

        {/* ---- Form (PNG'ye bu kısım çıkar) ---- */}
        <div ref={ref} className="mx-auto w-full max-w-[794px] bg-white p-6 text-[#111]" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <div className="text-center">
            <div className="text-[28px] font-extrabold tracking-[0.2em]" style={{ color: DARK }}>ELF FARMA</div>
            <div className="mt-0.5 text-[13px] font-semibold tracking-[0.15em] text-[#444]">MEDİKAL ESTETİK / ÜRÜN SİPARİŞ FORMU</div>
          </div>

          <div className="mt-4 grid grid-cols-2">
            <Field label="Sipariş Tarihi" value={f.date} onChange={set('date')} exporting={exporting} height={40} />
            <Field label="Sipariş No" value={f.no} onChange={set('no')} exporting={exporting} height={40} />
          </div>

          <SectionBar no="01" title="DOKTOR BİLGİLERİ" />
          <div className="grid grid-cols-2">
            <Field label="Doktor Adı Soyadı" value={f.doctor} onChange={set('doctor')} exporting={exporting} />
            <Field label="T.C. Kimlik Numarası" value={f.tc} onChange={set('tc')} exporting={exporting} />
            <Field label="Telefon Numarası" value={f.phone} onChange={set('phone')} exporting={exporting} />
            <Field label="Klinik / Kurum Adı" value={f.clinic} onChange={set('clinic')} exporting={exporting} />
            <Field label="İl / İlçe" value={f.city} onChange={set('city')} exporting={exporting} />
            <Field label="Teslimat Adresi" value={f.address} onChange={set('address')} exporting={exporting} />
          </div>

          <SectionBar no="02" title="SATIŞ TEMSİLCİSİ BİLGİLERİ" />
          <div className="grid grid-cols-2">
            <Field label="Doktorun Bağlı Olduğu Satış Temsilcisi" value={f.rep} onChange={set('rep')} exporting={exporting} list="order-form-reps" />
            <Field label="Satış Bölgesi" value={f.region} onChange={set('region')} exporting={exporting} />
          </div>

          <SectionBar no="03" title="ÜRÜN SİPARİŞ DETAYLARI" />
          <table className="w-full table-fixed border-collapse">
            <colgroup>
              <col className="w-[40%]" />
              <col className="w-[14%]" />
              <col className="w-[23%]" />
              <col className="w-[23%]" />
            </colgroup>
            <thead>
              <tr className="bg-[#eef0f2] text-[11px] font-bold text-[#333]">
                <th className="border px-2 py-1 text-left" style={{ borderColor: LINE }}>Ürün Adı</th>
                <th className="border px-2 py-1" style={{ borderColor: LINE }}>Adet</th>
                <th className="border px-2 py-1" style={{ borderColor: LINE }}>Birim Fiyat (TL)</th>
                <th className="border px-2 py-1" style={{ borderColor: LINE }}>Tutar (TL)</th>
              </tr>
            </thead>
            <tbody>
              {f.rows.map((r, i) => {
                const isOther = i === f.rows.length - 1
                const amount = num(r.qty) * num(r.price)
                return (
                  <tr key={i}>
                    <td className={cell} style={{ borderColor: LINE }}>
                      {isOther ? (
                        exporting ? (
                          <span>Diğer{r.name ? `: ${r.name}` : ''}</span>
                        ) : (
                          <span className="flex gap-1">
                            Diğer:
                            <input className="w-full bg-transparent outline-none" value={r.name} onChange={(e) => setRow(i, { name: e.target.value })} />
                          </span>
                        )
                      ) : (
                        r.name
                      )}
                    </td>
                    <td className={cell} style={{ borderColor: LINE }}>
                      {exporting ? (
                        <div className="text-center tabular-nums">{r.qty}</div>
                      ) : (
                        <input className={`${cellInput} text-center`} inputMode="numeric" value={r.qty} onChange={(e) => setRow(i, { qty: e.target.value.replace(/[^\d]/g, '') })} />
                      )}
                    </td>
                    <td className={cell} style={{ borderColor: LINE }}>
                      {exporting ? (
                        <div className="text-right tabular-nums">{r.price}</div>
                      ) : (
                        <input className={cellInput} inputMode="decimal" value={r.price} onChange={(e) => setRow(i, { price: e.target.value.replace(/[^\d.,]/g, '') })} />
                      )}
                    </td>
                    <td className={`${cell} text-right tabular-nums`} style={{ borderColor: LINE }}>{money(amount)}</td>
                  </tr>
                )
              })}
              <tr className="bg-[#eef0f2] font-bold">
                <td colSpan={3} className={`${cell} text-right`} style={{ borderColor: LINE }}>TOPLAM</td>
                <td className={`${cell} text-right tabular-nums`} style={{ borderColor: LINE }}>{money(total)}</td>
              </tr>
            </tbody>
          </table>

          <SectionBar no="04" title="ÖDEME VE SİPARİŞ NOTLARI" />
          <div className="grid grid-cols-2">
            <div className="flex flex-col border px-2 pt-1 pb-1" style={{ borderColor: LINE, minHeight: 46 }}>
              <span className="text-[10px] font-semibold tracking-wide text-[#555] uppercase">Ödeme</span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5 text-[13px]">
                {PAYMENTS.map((p) => {
                  const on = f.payment.includes(p)
                  return (
                    <button
                      key={p}
                      type="button"
                      className="flex items-center gap-1.5"
                      onClick={() => set('payment')(on ? f.payment.filter((x) => x !== p) : [...f.payment, p])}
                    >
                      <span className="inline-flex size-[13px] items-center justify-center border text-[10px] leading-none font-bold" style={{ borderColor: '#555' }}>
                        {on ? '✓' : ''}
                      </span>
                      {p}
                    </button>
                  )
                })}
              </div>
            </div>
            <Field label="Ödeme Vadesi" value={f.term} onChange={set('term')} exporting={exporting} />
            <Field label="Promosyon / Bedelsiz Ürünler" value={f.promo} onChange={set('promo')} exporting={exporting} multiline height={80} />
            <Field label="Sipariş Notları" value={f.notes} onChange={set('notes')} exporting={exporting} multiline height={80} />
          </div>

          <SectionBar no="05" title="SİPARİŞ ONAYI" />
          <div className="grid grid-cols-4">
            {['Doktor Kaşe / İmza', 'Satış Temsilcisi İmza', 'Satış Müdürü Onayı', 'Yönetim Onayı'].map((l) => (
              <div key={l} className="border px-2 pt-1" style={{ borderColor: LINE, height: 84 }}>
                <span className="text-[10px] font-semibold tracking-wide text-[#555] uppercase">{l}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center text-[11px] text-[#444]">
            <div className="font-bold text-[#111]">Yönetim onayı alınmadan ürün çıkışı yapılmaz.</div>
            <div className="mt-0.5">T.C. kimlik numarası yalnızca gerekli ve bulunduğu durumlarda alınmalıdır.</div>
            <div className="mt-1 font-semibold tracking-wide">www.elffarma.com</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
