import * as React from 'react'
import { Plus, Loader2, X } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CurrencyInput } from '@/components/ui/currency-input'
import { cn } from '@/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CustomerCombobox } from '@/features/customers/CustomerCombobox'
import { ProductCombobox } from '@/features/stock/ProductCombobox'
import { useCustomer } from '@/features/customers/hooks'
import { useProducts } from '@/features/stock/hooks'
import { useSalesReps } from '@/features/salesReps/hooks'
import { formatPhoneTR } from '@/lib/personFormat'
import {
  cargoItemPaid,
  cargoPayState,
  createCargoShipment,
  deleteCargoShipment,
  markCargoShipped,
  syncCargoDueReminder,
  withDr,
  updateCargoItem,
  type CargoPayState,
  type CargoShipmentInput,
} from './api'
import { payStateClass } from './payState'
import type { CargoShipment, Customer, Product } from '@/types/database'

let rowIdCounter = 0
function nextRowId() {
  rowIdCounter += 1
  return `row-${rowIdCounter}`
}

interface ProductRow {
  id: string
  product: Product | undefined
  quantity: string
  /** Birim fiyat — ürün seçilince doktorun faturalı/faturasız fiyatıyla dolar, elle değiştirilir */
  price: number | undefined
  /** Ödeme: tamamı / hiç / kısmi (paidAmount kadar) */
  pay: CargoPayState
  paidAmount: number | undefined
  shipment?: CargoShipment
}

function emptyRow(): ProductRow {
  return { id: nextRowId(), product: undefined, quantity: '1', price: undefined, pay: 'unpaid', paidAmount: undefined }
}

/** Supabase hataları Error değil düz nesne gelir — "[object Object]" yerine asıl mesaj gösterilsin */
const errText = (err: unknown) => (err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : String(err))

const money = (n: number) => `${n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺`
const rowAmount = (r: ProductRow) => (Number(r.quantity) || 0) * (r.price ?? 0)
const rowPaid = (r: ProductRow) => (r.pay === 'paid' ? rowAmount(r) : r.pay === 'partial' ? Math.min(r.paidAmount ?? 0, rowAmount(r)) : 0)
const payLabel: Record<CargoPayState, string> = { paid: 'Ödendi', unpaid: 'Ödenmedi', partial: 'Kısmi ödeme' }

const NO_REP = '__none__'

/** Cariye işlenecek birim fiyat — doktor faturalıysa faturalı, değilse faturasız fiyat (yoksa faturalı). */
function priceFor(product: Product | undefined, customer: Customer | undefined): number {
  if (!product) return 0
  const uninvoiced = customer && !customer.is_invoiced ? product.unit_price_uninvoiced : null
  return Number(uninvoiced ?? product.unit_price ?? 0)
}

interface CargoFields {
  customerId: string | undefined
  recipientName: string
  phone: string
  address: string
  shipDate: string
  paymentDue: string
  salesRepId: string
  note: string
  /** Doktorun bu kargodan alınacak bakiyesi — boşsa ürünlerin toplamı; elle değiştirilebilir (2026-12-24) */
  balance: number | undefined
}

/**
 * En altta: Bu Kargo / Ödenen / Kalan Bakiye — doktorun bu kargodaki bakiyesi. Ürünler cariye satış, ödenenler
 * tahsilat olarak işlenir.
 */
function CargoTotals({ rows, balance }: { rows: ProductRow[]; balance: number | undefined }) {
  const total = rows.reduce((t, r) => t + rowAmount(r), 0)
  const paid = rows.reduce((t, r) => t + rowPaid(r), 0)
  const due = balance ?? total
  if (due <= 0 && paid <= 0) return null
  // Doktorun bu kargodan bakiyesi (kullanıcı isteği, 2026-12-24: "bu kargodan alınması gereken bakiye") −
  // ödenen = Kalan Bakiye; hepsi ödendiyse 0.
  const rest = due - paid
  const cell = (label: string, value: number, cls = '') => (
    <div>
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className={cn('font-semibold tabular-nums', cls)}>{money(value)}</p>
    </div>
  )
  return (
    <div className="bg-muted/40 grid gap-1 rounded-lg border p-2 text-sm">
      <div className="grid grid-cols-3 gap-2 text-center">
        {cell('Doktorun Bakiyesi', due)}
        {cell('Ödenen', paid, 'text-success')}
        {rest < -0.005
          ? cell('Fazla Ödeme', -rest, 'text-warning-foreground')
          : cell('Kalan Bakiye', Math.max(0, rest), rest > 0.005 ? 'text-destructive' : 'text-success')}
      </div>
      {balance != null && Math.abs(balance - total) > 0.005 && (
        <p className="text-muted-foreground text-center text-xs">
          Ürünlerin toplamı {money(total)} — bakiye elle {money(balance)} girildi
        </p>
      )}
    </div>
  )
}

/**
 * Yeni kargo ve kargo düzenleme pencerelerinin ortak gövdesi: doktor bilgileri, satış personeli, vade ve ürünler.
 * Telefon "0533 330 45 72" gibi aralıklı yazılır (kullanıcı isteği, 2026-12-22).
 */
function CargoFormBody({
  fields,
  setFields,
  rows,
  setRows,
  showStockHint,
  customer,
}: {
  customer: Customer | undefined
  fields: CargoFields
  setFields: React.Dispatch<React.SetStateAction<CargoFields>>
  rows: ProductRow[]
  setRows: React.Dispatch<React.SetStateAction<ProductRow[]>>
  showStockHint: boolean
}) {
  const { data: salesReps = [] } = useSalesReps()
  const set = (k: keyof CargoFields) => (v: string) => setFields((f) => ({ ...f, [k]: v }))
  const updateRow = (id: string, patch: Partial<ProductRow>) => setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const cargoTotal = rows.reduce((t, r) => t + rowAmount(r), 0)
  const { data: products = [] } = useProducts('')

  // Fiyatı boş satırlara ürünün kayıtlı fiyatı kendiliğinden yazılır (kullanıcı isteği, 2026-12-24: "ürünleri ve
  // adetleri yazdığımda fiyat rakamlarını otomatik yaz, gerekirse ben manuel düzelteyim") — doktor faturalıysa
  // faturalı, değilse faturasız fiyat. Elle girilmiş fiyata dokunulmaz.
  React.useEffect(() => {
    if (products.length === 0) return
    setRows((prev) => {
      let changed = false
      const next = prev.map((r) => {
        if (r.price != null) return r
        const product = r.product ?? products.find((p) => p.id === r.shipment?.product_id)
        const price = priceFor(product, customer)
        if (!price) return r
        changed = true
        return { ...r, price }
      })
      return changed ? next : prev
    })
  }, [rows, products, customer, setRows])

  return (
    <>
      <div className="grid gap-1.5">
        <Label>Doktor / Müşteri</Label>
        <CustomerCombobox
          value={fields.customerId}
          onChange={(id) => setFields((f) => ({ ...f, customerId: id }))}
          placeholder="Seçin — listede yoksa aşağıya adını yazın, Cari Kart açılır"
        />
      </div>
      <div className="grid gap-1.5">
        <Label>Alıcı Adı</Label>
        <Input value={fields.recipientName} onChange={(e) => set('recipientName')(e.target.value)} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-1.5">
          <Label>Telefon</Label>
          <Input type="tel" value={fields.phone} onChange={(e) => set('phone')(e.target.value)} placeholder="0532 123 45 67" />
        </div>
        <div className="grid gap-1.5">
          <Label>Gönderim Tarihi</Label>
          <Input type="date" value={fields.shipDate} onChange={(e) => set('shipDate')(e.target.value)} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-1.5">
          <Label>Satış Personeli</Label>
          <Select value={fields.salesRepId} onValueChange={set('salesRepId')}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_REP}>Belirtilmedi</SelectItem>
              {salesReps
                .filter((r) => r.is_active || r.id === fields.salesRepId)
                .map((rep) => (
                  <SelectItem key={rep.id} value={rep.id}>
                    {rep.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label>Vade</Label>
          <Input type="date" value={fields.paymentDue} onChange={(e) => set('paymentDue')(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label>Adres</Label>
        <Textarea rows={2} value={fields.address} onChange={(e) => set('address')(e.target.value)} />
      </div>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label>Ürünler</Label>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Doktorun Bakiyesi</span>
            <CurrencyInput
              className="w-36"
              placeholder={cargoTotal > 0 ? money(cargoTotal) : 'Bu kargodan'}
              value={fields.balance}
              onChange={(v) => setFields((f) => ({ ...f, balance: v }))}
            />
          </div>
        </div>
        {rows.map((row) => (
          <div key={row.id} className="grid grid-cols-[1fr_auto_auto_auto_auto] items-start gap-2">
            <div className="grid gap-1">
              <ProductCombobox
                value={row.product?.id ?? row.shipment?.product_id ?? undefined}
                onChange={(p) => updateRow(row.id, { product: p, price: priceFor(p, customer) || row.price })}
              />
              {showStockHint && row.product && !row.shipment && Number(row.quantity) > row.product.current_quantity && (
                <p className="text-destructive text-xs">Stokta {row.product.current_quantity} Paket var — yetersiz stok</p>
              )}
            </div>
            <Input
              type="number"
              min="1"
              className="w-16"
              title="Adet"
              value={row.quantity}
              onChange={(e) => updateRow(row.id, { quantity: e.target.value })}
            />
            {/* Kutuda satırın TOPLAM tutarı (adet × birim fiyat) — kullanıcı isteği, 2026-12-24: "10 adet girdim, toplamını
                yaz". Elle değiştirilen toplam adede bölünerek birim fiyata çevrilir; adet değişince toplam yeniden hesaplanır. */}
            <div className="grid gap-0.5">
              <CurrencyInput
                className="w-32"
                placeholder="Tutar"
                value={row.price != null ? rowAmount(row) : undefined}
                onChange={(v) => {
                  const qty = Number(row.quantity) || 1
                  updateRow(row.id, { price: v == null ? undefined : Math.round((v / qty) * 100) / 100 })
                }}
              />
              {row.price != null && Number(row.quantity) > 1 && (
                <span className="text-muted-foreground text-right text-[11px] tabular-nums">birim {money(row.price)}</span>
              )}
            </div>
            <Select value={row.pay} onValueChange={(v) => updateRow(row.id, { pay: v as CargoPayState })}>
              <SelectTrigger className={cn('w-32 font-medium', payStateClass[row.pay])} title="Ödeme durumu — cariye tahsilat olarak işlenir">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(['paid', 'unpaid', 'partial'] as CargoPayState[]).map((st) => (
                  <SelectItem key={st} value={st}>
                    {payLabel[st]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="Ürünü kargodan çıkar"
              disabled={rows.length === 1}
              onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
            >
              <X className="size-4" />
            </Button>
            {(row.pay === 'partial' || (row.pay !== 'unpaid' && rowAmount(row) <= 0)) && (
              <div className="col-span-5 -mt-1 mb-1 flex flex-wrap items-center justify-end gap-2 text-xs">
                {row.pay === 'partial' && (
                  <>
                    <span className="text-muted-foreground">Ödenen</span>
                    <CurrencyInput className="w-28" placeholder="Tutar" value={row.paidAmount} onChange={(v) => updateRow(row.id, { paidAmount: v })} />
                    {rowAmount(row) > 0 && (
                      <span className="text-warning-foreground font-medium">Kalan {money(Math.max(0, rowAmount(row) - (row.paidAmount ?? 0)))}</span>
                    )}
                  </>
                )}
                {rowAmount(row) <= 0 && <span className="text-destructive">Önce fiyat girin</span>}
              </div>
            )}
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" className="justify-self-start" onClick={() => setRows((prev) => [...prev, emptyRow()])}>
          <Plus className="size-3.5" /> Ürün Ekle
        </Button>
        <CargoTotals rows={rows} balance={fields.balance} />
      </div>
      <div className="grid gap-1.5">
        <Label>Not (opsiyonel)</Label>
        <Textarea rows={2} value={fields.note} onChange={(e) => set('note')(e.target.value)} />
      </div>
    </>
  )
}

function commonInput(fields: CargoFields): Omit<CargoShipmentInput, 'product_id' | 'product_name' | 'quantity'> {
  return {
    customer_id: fields.customerId ?? null,
    recipient_name: withDr(fields.recipientName),
    phone: fields.phone.trim() || null,
    address: fields.address.trim() || null,
    ship_date: fields.shipDate || null,
    payment_due: fields.paymentDue || null,
    sales_rep_id: fields.salesRepId !== NO_REP ? fields.salesRepId : null,
    note: fields.note.trim() || null,
    previous_balance: fields.balance ?? null,
  }
}

function useInvalidateCargo() {
  const queryClient = useQueryClient()
  return () => {
    for (const key of ['cargo_shipments', 'reminders', 'products', 'stock_movements', 'sales', 'customers', 'payments', 'stock_count_items']) {
      queryClient.invalidateQueries({ queryKey: [key] })
    }
  }
}

const emptyFields = (): CargoFields => ({
  customerId: undefined,
  recipientName: '',
  phone: '',
  address: '',
  shipDate: '',
  paymentDue: '',
  salesRepId: NO_REP,
  note: '',
  balance: undefined,
})

/**
 * Yeni kargo kaydı — bir doktor seçilirse alıcı adı/telefon/adres/satış personeli/vade kartından dolar, hepsi
 * elle değiştirilebilir. Listede olmayan bir doktor yazılırsa Cari Kart'ta yeni kart açılır. Her ürün satırı
 * ayrı bir kargo kalemi olarak kaydedilir; kayıt anında stoktan düşer ve doktorun carisine satış olarak işlenir
 * (kullanıcı isteği, 2026-12-22: "bağlantılı gitsin cari ve stokla").
 */
export function CargoForm() {
  const [open, setOpen] = React.useState(false)
  const [fields, setFields] = React.useState<CargoFields>(emptyFields)
  const [rows, setRows] = React.useState<ProductRow[]>([emptyRow()])
  const [saving, setSaving] = React.useState(false)
  const { data: customer } = useCustomer(fields.customerId)
  const invalidate = useInvalidateCargo()

  React.useEffect(() => {
    if (!customer) return
    setFields((f) => ({
      ...f,
      recipientName: customer.full_name,
      phone: formatPhoneTR(customer.phone),
      address: customer.address ?? '',
      salesRepId: customer.sales_rep_id ?? f.salesRepId,
      paymentDue: customer.next_payment_due ?? f.paymentDue,
    }))
  }, [customer])

  function reset() {
    setFields(emptyFields())
    setRows([emptyRow()])
  }

  const validRows = rows.filter((r): r is ProductRow & { product: Product } => !!r.product && Number(r.quantity) > 0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!fields.recipientName.trim() || validRows.length === 0) return
    setSaving(true)
    try {
      let customerId = fields.customerId ?? null
      for (const row of validRows) {
        // İlk kalem yeni doktor kartı açtıysa diğer kalemler aynı karta bağlanır
        const created = await createCargoShipment({
          ...commonInput(fields),
          customer_id: customerId,
          product_id: row.product.id,
          product_name: row.product.name,
          quantity: Number(row.quantity),
          unit_price: row.price ?? 0,
        }, { paidAmount: rowPaid(row) })
        customerId = created.customer_id
      }
      await syncCargoDueReminder({ recipient_name: withDr(fields.recipientName), ship_date: fields.shipDate || null })
      toast.success('Kargo kaydı eklendi', { description: 'Stoktan düşüldü ve doktorun carisine işlendi.' })
      reset()
      setOpen(false)
    } catch (err) {
      toast.error('Eklenemedi', { description: errText(err) })
    } finally {
      setSaving(false)
      invalidate()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus /> Yeni Kargo
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Yeni Kargo Kaydı</DialogTitle>
          <DialogDescription>Ürünler stoktan düşülür ve doktorun Cari Kart'ına satış olarak işlenir; ödenen tutar tahsilat olarak yazılır.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <CargoFormBody customer={customer} fields={fields} setFields={setFields} rows={rows} setRows={setRows} showStockHint />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={saving || !fields.recipientName.trim() || validRows.length === 0}>
              {saving && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Bir alıcının kargosunun TAMAMINI düzenler — doktor bilgileri, satış personeli, vade ve bütün ürün satırları tek
 * pencerede (kullanıcı isteği, 2026-12-21). Ürün eklenebilir/çıkarılabilir/değiştirilebilir; stok ve carideki
 * satış otomatik düzeltilir (bkz. api.ts updateCargoItem).
 */
export function EditCargoGroupDialog({
  group,
  open,
  onOpenChange,
}: {
  group: CargoShipment[]
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const first = group[0]
  const pick = <K extends keyof CargoShipment>(k: K) => group.find((g) => g[k])?.[k] ?? null
  const { data: products = [] } = useProducts('')
  const productById = React.useMemo(() => new Map(products.map((p) => [p.id, p])), [products])
  const [fields, setFields] = React.useState<CargoFields>(() => ({
    customerId: first.customer_id ?? undefined,
    recipientName: first.recipient_name,
    phone: formatPhoneTR(pick('phone') as string | null),
    address: (pick('address') as string | null) ?? '',
    shipDate: first.ship_date ?? '',
    paymentDue: (pick('payment_due') as string | null) ?? '',
    salesRepId: (pick('sales_rep_id') as string | null) ?? NO_REP,
    note: (pick('note') as string | null) ?? '',
    balance: first.previous_balance != null ? Number(first.previous_balance) : undefined,
  }))
  const [rows, setRows] = React.useState<ProductRow[]>(() =>
    group.map((sh) => ({
      id: nextRowId(),
      shipment: sh,
      product: undefined,
      quantity: String(sh.quantity),
      price: sh.unit_price ?? undefined,
      pay: cargoPayState(sh),
      paidAmount: cargoItemPaid(sh) || undefined,
    })),
  )
  const [saving, setSaving] = React.useState(false)
  const { data: customer } = useCustomer(fields.customerId)
  const invalidate = useInvalidateCargo()
  const allShipped = group.every((g) => g.status === 'gonderildi')

  const validRows = rows.filter((r) => (r.product || r.shipment) && Number(r.quantity) > 0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!fields.recipientName.trim() || validRows.length === 0) return
    setSaving(true)
    try {
      const keptIds = new Set(validRows.map((r) => r.shipment?.id).filter(Boolean))
      for (const sh of group) {
        if (!keptIds.has(sh.id)) await deleteCargoShipment(sh, { returnStock: true })
      }
      let customerId = fields.customerId ?? null
      for (const r of validRows) {
        const product = r.product ?? (r.shipment?.product_id ? productById.get(r.shipment.product_id) : undefined)
        const input: CargoShipmentInput = {
          ...commonInput(fields),
          customer_id: customerId,
          product_id: product?.id ?? r.shipment?.product_id ?? null,
          product_name: product?.name ?? r.shipment?.product_name ?? '',
          quantity: Number(r.quantity),
          unit_price: r.price ?? null,
        }
        if (!input.product_id && !r.shipment) continue
        const saved = r.shipment
          ? await updateCargoItem(r.shipment, input, { paidAmount: rowPaid(r) })
          : await createCargoShipment(input, { paidAmount: rowPaid(r) })
        customerId = saved.customer_id
        // Kargonun geri kalanı zaten gönderilmişse yeni eklenen ürün de gönderilmiş sayılır
        if (!r.shipment && allShipped) await markCargoShipped(saved)
      }
      // Vade hatırlatması: kargonun yeni hâli için, alıcı/tarih değiştiyse eski grup için de
      await syncCargoDueReminder({ recipient_name: withDr(fields.recipientName), ship_date: fields.shipDate || null })
      if (first.recipient_name !== withDr(fields.recipientName) || (first.ship_date ?? '') !== fields.shipDate) {
        await syncCargoDueReminder(first)
      }
      toast.success('Kargo güncellendi')
      onOpenChange(false)
    } catch (err) {
      toast.error('Güncellenemedi', { description: errText(err) })
    } finally {
      setSaving(false)
      invalidate()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Kargoyu Düzenle</DialogTitle>
          <DialogDescription>Ürün ekler, çıkarır ya da miktar değiştirirseniz stok ve doktorun carisi otomatik düzeltilir.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <CargoFormBody customer={customer} fields={fields} setFields={setFields} rows={rows} setRows={setRows} showStockHint={false} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={saving || !fields.recipientName.trim() || validRows.length === 0}>
              {saving && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
