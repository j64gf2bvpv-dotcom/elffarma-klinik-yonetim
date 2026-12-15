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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ProductCombobox } from '@/features/stock/ProductCombobox'
import { useRecordStockMovement } from '@/features/stock/hooks'
import { useCreateIncomingShipment, useUpdateIncomingShipment } from './hooks'
import { syncIncomingReminderDate } from './api'
import type { IncomingShipment, IncomingShipmentStatus, Product } from '@/types/database'

export const incomingStatusLabel: Record<IncomingShipmentStatus, string> = {
  siparis: 'Sipariş Verildi',
  yolda: 'Yolda',
  teslim_alindi: 'Teslim Alındı',
}

export const incomingStatusOptions: IncomingShipmentStatus[] = ['siparis', 'yolda', 'teslim_alindi']

let rowIdCounter = 0
function nextRowId() {
  rowIdCounter += 1
  return `in-row-${rowIdCounter}`
}

interface ProductRow {
  id: string
  product: Product | undefined
  quantity: string
  lotNo: string
  expiry: string
}

function emptyRow(): ProductRow {
  return { id: nextRowId(), product: undefined, quantity: '1', lotNo: '', expiry: '' }
}

/**
 * Yeni gelen ürün / sevkiyat kaydı — bir sevkiyatta birden fazla ürün
 * olabilir; her satır ayrı kayıt olarak (aynı tedarikçi/irsaliye/tarih
 * bilgisiyle) saklanır. Durum "Teslim Alındı" seçilirse ürünler hemen stoğa
 * eklenir; "Sipariş Verildi"/"Yolda" ise stok, tablodan teslim alındı
 * işaretlenince artar.
 */
export function IncomingShipmentForm() {
  const [open, setOpen] = React.useState(false)
  const [supplier, setSupplier] = React.useState('')
  const [waybillNo, setWaybillNo] = React.useState('')
  const [status, setStatus] = React.useState<IncomingShipmentStatus>('yolda')
  const [expectedDate, setExpectedDate] = React.useState('')
  const [rows, setRows] = React.useState<ProductRow[]>([emptyRow()])
  const [note, setNote] = React.useState('')
  const createMutation = useCreateIncomingShipment()

  function reset() {
    setSupplier('')
    setWaybillNo('')
    setStatus('yolda')
    setExpectedDate('')
    setRows([emptyRow()])
    setNote('')
  }

  function updateRow(id: string, patch: Partial<ProductRow>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  const validRows = rows.filter((r): r is ProductRow & { product: Product } => !!r.product && Number(r.quantity) > 0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validRows.length === 0) return
    for (const row of validRows) {
      await createMutation.mutateAsync({
        status,
        input: {
          supplier: supplier.trim() || null,
          waybill_no: waybillNo.trim() || null,
          product_id: row.product.id,
          product_name: row.product.name,
          quantity: Number(row.quantity),
          lot_no: row.lotNo.trim() || null,
          expiry_date: row.expiry || null,
          expected_date: expectedDate || null,
          note: note.trim() || null,
        },
      })
    }
    reset()
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) reset()
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus /> Yeni Gelen Ürün
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Yeni Ürün Sevkiyatı</DialogTitle>
          <DialogDescription>
            "Teslim Alındı" seçerseniz ürünler hemen stoğa eklenir. Diğer durumlarda stok, teslim alındığında artar.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label>Tedarikçi / Firma</Label>
              <Input value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder="Örn. üretici firma" />
            </div>
            <div className="grid gap-1.5">
              <Label>İrsaliye / Fatura No</Label>
              <Input value={waybillNo} onChange={(e) => setWaybillNo(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>Durum</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as IncomingShipmentStatus)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {incomingStatusOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {incomingStatusLabel[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label>Beklenen Geliş Tarihi</Label>
              <Input type="date" value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Ürünler</Label>
            <div className="text-muted-foreground hidden grid-cols-[minmax(0,1fr)_4.5rem_7rem_9rem_2.25rem] gap-2 text-xs sm:grid">
              <span>Ürün</span>
              <span>Adet</span>
              <span>Lot No</span>
              <span>SKT</span>
              <span />
            </div>
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[minmax(0,1fr)_4.5rem_2.25rem] items-start gap-2 sm:grid-cols-[minmax(0,1fr)_4.5rem_7rem_9rem_2.25rem]"
              >
                <ProductCombobox value={row.product?.id} onChange={(p) => updateRow(row.id, { product: p })} />
                <Input
                  type="number"
                  min="1"
                  aria-label="Adet"
                  value={row.quantity}
                  onChange={(e) => updateRow(row.id, { quantity: e.target.value })}
                />
                <Input
                  className="col-start-1 sm:col-start-auto"
                  placeholder="Lot no"
                  aria-label="Lot no"
                  value={row.lotNo}
                  onChange={(e) => updateRow(row.id, { lotNo: e.target.value })}
                />
                <Input
                  type="date"
                  aria-label="Son kullanma tarihi"
                  title="Son kullanma tarihi"
                  value={row.expiry}
                  onChange={(e) => updateRow(row.id, { expiry: e.target.value })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="row-start-1 col-start-3 sm:col-start-5"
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
            <Button type="submit" disabled={createMutation.isPending || validRows.length === 0}>
              {createMutation.isPending && <Loader2 className="animate-spin" />}
              {status === 'teslim_alindi' ? 'Kaydet ve Stoğa Ekle' : 'Kaydet'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Kayıt düzenleme. Teslim alınmış (stoğa eklenmiş) bir kayıtta ürün ve
 * lot/SKT kilitlidir — değiştirmek için önce durum geri alınmalı; miktar
 * değişirse yalnız fark kadar giriş/çıkış hareketi yapılır.
 */
export function EditIncomingShipmentDialog({ shipment }: { shipment: IncomingShipment }) {
  const received = shipment.status === 'teslim_alindi'
  const [open, setOpen] = React.useState(false)
  const [supplier, setSupplier] = React.useState(shipment.supplier ?? '')
  const [waybillNo, setWaybillNo] = React.useState(shipment.waybill_no ?? '')
  const [productId, setProductId] = React.useState<string | undefined>(shipment.product_id ?? undefined)
  const [productName, setProductName] = React.useState(shipment.product_name)
  const [quantity, setQuantity] = React.useState(String(shipment.quantity))
  const [lotNo, setLotNo] = React.useState(shipment.lot_no ?? '')
  const [expiry, setExpiry] = React.useState(shipment.expiry_date ?? '')
  const [expectedDate, setExpectedDate] = React.useState(shipment.expected_date ?? '')
  const [note, setNote] = React.useState(shipment.note ?? '')

  const updateMutation = useUpdateIncomingShipment()
  const recordMovement = useRecordStockMovement()

  function reset() {
    setSupplier(shipment.supplier ?? '')
    setWaybillNo(shipment.waybill_no ?? '')
    setProductId(shipment.product_id ?? undefined)
    setProductName(shipment.product_name)
    setQuantity(String(shipment.quantity))
    setLotNo(shipment.lot_no ?? '')
    setExpiry(shipment.expiry_date ?? '')
    setExpectedDate(shipment.expected_date ?? '')
    setNote(shipment.note ?? '')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!productId) return
    const qty = Number(quantity)
    if (!Number.isFinite(qty) || qty <= 0) return

    if (received && shipment.product_id && qty !== shipment.quantity) {
      const delta = qty - shipment.quantity
      await recordMovement.mutateAsync({
        product_id: shipment.product_id,
        movement_type: delta > 0 ? 'in' : 'out',
        quantity: Math.abs(delta),
        lot_id: shipment.lot_id,
        reason: 'Gelen ürün kaydı düzenlendi — miktar farkı',
        note: supplier.trim() || null,
      })
    }

    if (shipment.reminder_id && expectedDate && expectedDate !== shipment.expected_date) {
      await syncIncomingReminderDate(shipment.reminder_id, expectedDate).catch(() => {})
    }

    await updateMutation.mutateAsync({
      id: shipment.id,
      input: {
        supplier: supplier.trim() || null,
        waybill_no: waybillNo.trim() || null,
        product_id: productId,
        product_name: productName,
        quantity: qty,
        lot_no: lotNo.trim() || null,
        expiry_date: expiry || null,
        expected_date: expectedDate || null,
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
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" title="Düzenle">
          <Pencil className="size-3.5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Gelen Ürün Kaydını Düzenle</DialogTitle>
          {received && (
            <DialogDescription>
              Bu ürün teslim alınıp stoğa eklendi — miktarı değiştirirseniz stok farkı otomatik düzeltilir. Ürünü ya da
              lot bilgisini değiştirmek için önce durumu geri alın.
            </DialogDescription>
          )}
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label>Tedarikçi / Firma</Label>
              <Input value={supplier} onChange={(e) => setSupplier(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>İrsaliye / Fatura No</Label>
              <Input value={waybillNo} onChange={(e) => setWaybillNo(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">
            <div className="grid gap-1.5">
              <Label>Ürün</Label>
              {received ? (
                <Input value={productName} disabled />
              ) : (
                <ProductCombobox
                  value={productId}
                  onChange={(p) => {
                    setProductId(p.id)
                    setProductName(p.name)
                  }}
                />
              )}
            </div>
            <div className="grid gap-1.5">
              <Label>Adet</Label>
              <Input type="number" min="1" className="w-20" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-1.5">
              <Label>Lot No</Label>
              <Input value={lotNo} disabled={received} onChange={(e) => setLotNo(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label>Son Kullanma Tarihi</Label>
              <Input type="date" value={expiry} disabled={received} onChange={(e) => setExpiry(e.target.value)} />
            </div>
          </div>
          {!received && (
            <div className="grid gap-1.5">
              <Label>Beklenen Geliş Tarihi</Label>
              <Input type="date" value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} />
            </div>
          )}
          <div className="grid gap-1.5">
            <Label>Not (opsiyonel)</Label>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={submitting || !productId}>
              {submitting && <Loader2 className="animate-spin" />}
              Kaydet
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
