import * as React from 'react'
import { Plus, Loader2, Pencil, X } from 'lucide-react'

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
import { CustomerCombobox } from '@/features/customers/CustomerCombobox'
import { ProductCombobox } from '@/features/stock/ProductCombobox'
import { useCustomer } from '@/features/customers/hooks'
import { useRecordStockMovement } from '@/features/stock/hooks'
import { useCreateCargoShipment, useUpdateCargoShipment } from './hooks'
import { createCargoShipment, deleteCargoShipment, markCargoShipped, updateCargoShipment } from './api'
import { recordStockMovement } from '@/features/stock/api'
import { useProducts } from '@/features/stock/hooks'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { CargoShipment, Product } from '@/types/database'

let rowIdCounter = 0
function nextRowId() {
  rowIdCounter += 1
  return `row-${rowIdCounter}`
}

interface ProductRow {
  id: string
  product: Product | undefined
  quantity: string
}

function emptyRow(): ProductRow {
  return { id: nextRowId(), product: undefined, quantity: '1' }
}

/**
 * Yeni kargo kaydı — bir doktor/müşteri seçilirse alıcı adı/telefon/adres
 * otomatik dolduruluyor ama hepsi elle de değiştirilebiliyor (ör. farklı bir
 * teslimat adresi). Aynı alıcıya birden fazla ürün eklenebilir (kullanıcı
 * isteği, 2026-08-24) — her satır ayrı bir kargo kaydı olarak kaydedilir
 * (aynı alıcı/adres/tarih bilgisiyle), tablo ve durum/stok mantığı zaten
 * ürün başına çalıştığı için şema değişikliği gerekmiyor. Her ürün seçilince
 * kendi stok bağlantısı kurulur — "Gönderildi" işaretlenince o ürün üzerinden
 * gerçek bir stok çıkışı yapılır (bkz. api.ts markCargoShipped).
 */
export function CargoForm() {
  const [open, setOpen] = React.useState(false)
  const [customerId, setCustomerId] = React.useState<string | undefined>(undefined)
  const [recipientName, setRecipientName] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [address, setAddress] = React.useState('')
  const [rows, setRows] = React.useState<ProductRow[]>([emptyRow()])
  const [shipDate, setShipDate] = React.useState('')
  const [note, setNote] = React.useState('')
  const { data: customer } = useCustomer(customerId)
  const createMutation = useCreateCargoShipment()

  React.useEffect(() => {
    if (!customer) return
    setRecipientName(customer.full_name)
    setPhone(customer.phone ?? '')
    setAddress(customer.address ?? '')
  }, [customer])

  function reset() {
    setCustomerId(undefined)
    setRecipientName('')
    setPhone('')
    setAddress('')
    setRows([emptyRow()])
    setShipDate('')
    setNote('')
  }

  function updateRow(id: string, patch: Partial<ProductRow>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  const validRows = rows.filter((r): r is ProductRow & { product: Product } => !!r.product && Number(r.quantity) > 0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!recipientName.trim() || validRows.length === 0) return
    for (const row of validRows) {
      await createMutation.mutateAsync({
        customer_id: customerId ?? null,
        recipient_name: recipientName.trim(),
        phone: phone.trim() || null,
        address: address.trim() || null,
        product_id: row.product.id,
        product_name: row.product.name,
        quantity: Number(row.quantity),
        ship_date: shipDate || null,
        note: note.trim() || null,
      })
    }
    reset()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus /> Yeni Kargo
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Yeni Kargo Kaydı</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label>Doktor / Müşteri (opsiyonel)</Label>
            <CustomerCombobox value={customerId} onChange={setCustomerId} placeholder="Seçilirse bilgiler otomatik dolar" />
          </div>
          <div className="grid gap-1.5">
            <Label>Alıcı Adı</Label>
            <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label>Telefon</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>Gönderim Tarihi</Label>
              <Input type="date" value={shipDate} onChange={(e) => setShipDate(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label>Adres</Label>
            <Textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Ürünler</Label>
            {rows.map((row) => (
              <div key={row.id} className="grid grid-cols-[1fr_auto_auto] items-start gap-2">
                <div className="grid gap-1">
                  <ProductCombobox value={row.product?.id} onChange={(p) => updateRow(row.id, { product: p })} />
                  {row.product && Number(row.quantity) > row.product.current_quantity && (
                    <p className="text-destructive text-xs">
                      Stokta {row.product.current_quantity} Paket var — yetersiz stok
                    </p>
                  )}
                </div>
                <Input
                  type="number"
                  min="1"
                  className="w-20"
                  value={row.quantity}
                  onChange={(e) => updateRow(row.id, { quantity: e.target.value })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={rows.length === 1}
                  onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="justify-self-start"
              onClick={() => setRows((prev) => [...prev, emptyRow()])}
            >
              <Plus className="size-3.5" /> Ürün Ekle
            </Button>
          </div>
          <div className="grid gap-1.5">
            <Label>Not (opsiyonel)</Label>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={createMutation.isPending || !recipientName.trim() || validRows.length === 0}>
              {createMutation.isPending && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Var olan bir kargo kaydını düzenler — kullanıcı isteğiyle (2026-08-24,
 * "kargo kısmında düzenleme kısmı yok"). Kayıt zaten "Gönderildi" işaretliyse
 * (stok o an zaten düşülmüş) ürün/miktar değişince eski ürün/miktarın stok
 * etkisi geri alınıp yenisi uygulanır — CongressShipmentsPanel'deki
 * EditShipmentDialog ile aynı desen. Henüz gönderilmemiş kayıtlarda stok hiç
 * düşülmediği için sadece alanlar güncellenir, stok hareketi tetiklenmez.
 * Müşteri seçilince alıcı bilgilerini CargoForm'daki gibi otomatik doldurmuyor
 * — düzenlemede zaten elle girilmiş/özelleştirilmiş bilgilerin sessizce
 * ezilmemesi için.
 */
export function EditCargoDialog({
  shipment,
  open: openProp,
  onOpenChange,
}: {
  shipment: CargoShipment
  /** Verilirse dialog dışarıdan açılır/kapanır ve kendi kalem düğmesini göstermez
   * (Kargo listesinde İşlemler'deki tek düzenle düğmesi için, 2026-12-21). */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [openState, setOpenState] = React.useState(false)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : openState
  const setOpen = (v: boolean) => (controlled ? onOpenChange?.(v) : setOpenState(v))
  const [customerId, setCustomerId] = React.useState<string | undefined>(shipment.customer_id ?? undefined)
  const [recipientName, setRecipientName] = React.useState(shipment.recipient_name)
  const [phone, setPhone] = React.useState(shipment.phone ?? '')
  const [address, setAddress] = React.useState(shipment.address ?? '')
  const [productId, setProductId] = React.useState<string | undefined>(shipment.product_id ?? undefined)
  const [productName, setProductName] = React.useState(shipment.product_name)
  const [quantity, setQuantity] = React.useState(String(shipment.quantity))
  const [shipDate, setShipDate] = React.useState(shipment.ship_date ?? '')
  const [note, setNote] = React.useState(shipment.note ?? '')

  const updateMutation = useUpdateCargoShipment()
  const recordMovement = useRecordStockMovement()

  function reset() {
    setCustomerId(shipment.customer_id ?? undefined)
    setRecipientName(shipment.recipient_name)
    setPhone(shipment.phone ?? '')
    setAddress(shipment.address ?? '')
    setProductId(shipment.product_id ?? undefined)
    setProductName(shipment.product_name)
    setQuantity(String(shipment.quantity))
    setShipDate(shipment.ship_date ?? '')
    setNote(shipment.note ?? '')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!recipientName.trim() || !productId) return
    const qty = Number(quantity)
    if (!Number.isFinite(qty) || qty <= 0) return

    const productChanged = productId !== shipment.product_id
    const quantityChanged = qty !== shipment.quantity
    if (shipment.status === 'gonderildi' && shipment.product_id && (productChanged || quantityChanged)) {
      if (productChanged) {
        await recordMovement.mutateAsync({
          product_id: shipment.product_id,
          movement_type: 'return',
          quantity: shipment.quantity,
          reason: 'Kargo kaydı düzenlendi — eski ürün iptal edildi',
          note: recipientName,
        })
        await recordMovement.mutateAsync({
          product_id: productId,
          movement_type: 'out',
          quantity: qty,
          reason: 'Kargo kaydı düzenlendi — yeni ürün',
          note: recipientName,
        })
      } else {
        const delta = qty - shipment.quantity
        await recordMovement.mutateAsync({
          product_id: productId,
          movement_type: delta > 0 ? 'out' : 'return',
          quantity: Math.abs(delta),
          reason: 'Kargo kaydı düzenlendi — miktar farkı',
          note: recipientName,
        })
      }
    }

    await updateMutation.mutateAsync({
      id: shipment.id,
      input: {
        customer_id: customerId ?? null,
        recipient_name: recipientName.trim(),
        phone: phone.trim() || null,
        address: address.trim() || null,
        product_id: productId,
        product_name: productName,
        quantity: qty,
        ship_date: shipDate || null,
        note: note.trim() || null,
      },
    })
    setOpen(false)
  }

  const submitting = updateMutation.isPending || recordMovement.isPending

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) reset()
      }}
    >
      {!controlled && (
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" title="Düzenle">
            <Pencil className="size-3.5" />
          </Button>
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Kargo Kaydını Düzenle</DialogTitle>
          {shipment.status === 'gonderildi' && (
            <DialogDescription>
              Bu kayıt zaten "Gönderildi" işaretli — ürün ya da miktar değiştirirseniz stok farkı otomatik düzeltilir.
            </DialogDescription>
          )}
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label>Doktor / Müşteri (opsiyonel)</Label>
            <CustomerCombobox value={customerId} onChange={setCustomerId} placeholder="Seçilirse bilgiler otomatik dolar" />
          </div>
          <div className="grid gap-1.5">
            <Label>Alıcı Adı</Label>
            <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label>Telefon</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>Gönderim Tarihi</Label>
              <Input type="date" value={shipDate} onChange={(e) => setShipDate(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label>Adres</Label>
            <Textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-4">
            <div className="grid gap-1.5">
              <Label>Ürün</Label>
              <ProductCombobox
                value={productId}
                onChange={(p) => {
                  setProductId(p.id)
                  setProductName(p.name)
                }}
              />
            </div>
            <div className="grid gap-1.5">
              <Label>Miktar</Label>
              <Input type="number" min="1" className="w-20" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label>Not (opsiyonel)</Label>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={submitting || !recipientName.trim() || !productId}>
              {submitting && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

type GroupRow = ProductRow & { shipment?: CargoShipment }

/**
 * Bir alıcının kargosunun TAMAMINI düzenler — doktor bilgileri (alıcı, telefon,
 * adres, tarih, not) ve bütün ürün satırları tek pencerede (kullanıcı isteği,
 * 2026-12-21: "düzenlemeler için doktor bilgi ve ürün bilgi kısmının tamamı
 * açılsın"). Ürün eklenebilir/çıkarılabilir/değiştirilebilir. Kargo zaten
 * "Gönderildi" ise stok farkları otomatik düzeltilir: çıkarılan ürün stoğa
 * geri eklenir, eklenen ürün stoktan düşülür, miktar farkı uygulanır.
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
  const queryClient = useQueryClient()
  const { data: products = [] } = useProducts('')
  const productById = React.useMemo(() => new Map(products.map((p) => [p.id, p])), [products])
  const [customerId, setCustomerId] = React.useState<string | undefined>(first.customer_id ?? undefined)
  const [recipientName, setRecipientName] = React.useState(first.recipient_name)
  const [phone, setPhone] = React.useState(group.find((g) => g.phone)?.phone ?? '')
  const [address, setAddress] = React.useState(group.find((g) => g.address)?.address ?? '')
  const [shipDate, setShipDate] = React.useState(first.ship_date ?? '')
  const [note, setNote] = React.useState(group.find((g) => g.note)?.note ?? '')
  const [rows, setRows] = React.useState<GroupRow[]>(() =>
    group.map((sh) => ({ id: nextRowId(), shipment: sh, product: undefined, quantity: String(sh.quantity) })),
  )
  const [saving, setSaving] = React.useState(false)
  const allShipped = group.every((g) => g.status === 'gonderildi')

  // Var olan satırların ürün nesnesi ürün listesi yüklenince doldurulur
  React.useEffect(() => {
    if (products.length === 0) return
    setRows((prev) =>
      prev.map((r) => (r.product || !r.shipment?.product_id ? r : { ...r, product: productById.get(r.shipment.product_id) })),
    )
  }, [products.length, productById])

  function updateRow(id: string, patch: Partial<GroupRow>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  const validRows = rows.filter((r) => (r.product || r.shipment) && Number(r.quantity) > 0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!recipientName.trim() || validRows.length === 0) return
    setSaving(true)
    try {
      const common = {
        customer_id: customerId ?? null,
        recipient_name: recipientName.trim(),
        phone: phone.trim() || null,
        address: address.trim() || null,
        ship_date: shipDate || null,
        note: note.trim() || null,
      }
      const keptIds = new Set(validRows.map((r) => r.shipment?.id).filter(Boolean))
      // Çıkarılan ürünler
      for (const sh of group) {
        if (keptIds.has(sh.id)) continue
        if (sh.status === 'gonderildi' && sh.product_id) {
          await recordStockMovement({ product_id: sh.product_id, movement_type: 'return', quantity: sh.quantity, reason: 'Kargo düzenlendi — ürün kargodan çıkarıldı', note: recipientName })
        }
        await deleteCargoShipment(sh)
      }
      for (const r of validRows) {
        const qty = Number(r.quantity)
        const productId = r.product?.id ?? r.shipment?.product_id ?? null
        const productName = r.product?.name ?? r.shipment?.product_name ?? ''
        const sh = r.shipment
        if (sh) {
          if (sh.status === 'gonderildi' && sh.product_id && productId) {
            if (productId !== sh.product_id) {
              await recordStockMovement({ product_id: sh.product_id, movement_type: 'return', quantity: sh.quantity, reason: 'Kargo düzenlendi — eski ürün iptal edildi', note: recipientName })
              await recordStockMovement({ product_id: productId, movement_type: 'out', quantity: qty, reason: 'Kargo düzenlendi — yeni ürün', note: recipientName })
            } else if (qty !== sh.quantity) {
              const d = qty - sh.quantity
              await recordStockMovement({ product_id: productId, movement_type: d > 0 ? 'out' : 'return', quantity: Math.abs(d), reason: 'Kargo düzenlendi — miktar farkı', note: recipientName })
            }
          }
          await updateCargoShipment(sh.id, { ...common, product_id: productId, product_name: productName, quantity: qty })
        } else if (productId) {
          const created = await createCargoShipment({ ...common, product_id: productId, product_name: productName, quantity: qty })
          // Kargonun geri kalanı zaten gönderilmişse yeni eklenen ürün de gönderilmiş sayılır
          if (allShipped) await markCargoShipped(created)
        }
      }
      toast.success('Kargo güncellendi')
      onOpenChange(false)
    } catch (err) {
      toast.error('Güncellenemedi', { description: err instanceof Error ? err.message : String(err) })
    } finally {
      setSaving(false)
      queryClient.invalidateQueries({ queryKey: ['cargo_shipments'] })
      queryClient.invalidateQueries({ queryKey: ['reminders'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Kargoyu Düzenle</DialogTitle>
          {allShipped && (
            <DialogDescription>
              Bu kargo "Gönderildi" — ürün ekler, çıkarır ya da miktar değiştirirseniz stok farkı otomatik düzeltilir.
            </DialogDescription>
          )}
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label>Doktor / Müşteri (opsiyonel)</Label>
            <CustomerCombobox value={customerId} onChange={setCustomerId} placeholder="Doktor seçin" />
          </div>
          <div className="grid gap-1.5">
            <Label>Alıcı Adı</Label>
            <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label>Telefon</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>Gönderim Tarihi</Label>
              <Input type="date" value={shipDate} onChange={(e) => setShipDate(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label>Adres</Label>
            <Textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Ürünler</Label>
            {rows.map((row) => (
              <div key={row.id} className="grid grid-cols-[1fr_auto_auto] items-start gap-2">
                <div className="grid gap-1">
                  <ProductCombobox value={row.product?.id ?? row.shipment?.product_id ?? undefined} onChange={(p) => updateRow(row.id, { product: p })} />
                </div>
                <Input type="number" min="1" className="w-20" value={row.quantity} onChange={(e) => updateRow(row.id, { quantity: e.target.value })} />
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
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" className="justify-self-start" onClick={() => setRows((prev) => [...prev, emptyRow()])}>
              <Plus className="size-3.5" /> Ürün Ekle
            </Button>
          </div>
          <div className="grid gap-1.5">
            <Label>Not (opsiyonel)</Label>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={saving || !recipientName.trim() || validRows.length === 0}>
              {saving && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
