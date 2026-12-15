import * as React from 'react'
import { format } from 'date-fns'
import { tr as trLocale } from 'date-fns/locale/tr'
import { Trash2 } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ExportMenu } from '@/components/ExportMenu'
import type { ExportColumn } from '@/lib/exportData'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { cn } from '@/lib/utils'
import {
  IncomingShipmentForm,
  EditIncomingShipmentDialog,
  incomingStatusLabel,
  incomingStatusOptions,
} from './IncomingShipmentForm'
import { useIncomingShipments, useUpdateIncomingStatus, useDeleteIncomingShipment } from './hooks'
import type { IncomingShipment, IncomingShipmentStatus } from '@/types/database'

const statusTriggerClass: Record<IncomingShipmentStatus, string> = {
  siparis: 'border-secondary/40 bg-secondary/40 text-secondary-foreground',
  yolda: 'border-warning/40 bg-warning/10 text-warning-foreground',
  teslim_alindi: 'border-success/40 bg-success/10 text-success-foreground',
}

type Filter = 'bekleyen' | 'teslim' | 'tumu'

const filterLabel: Record<Filter, string> = {
  bekleyen: 'Bekleyenler',
  teslim: 'Teslim Alınanlar',
  tumu: 'Tümü',
}

function fmtDate(value: string | null) {
  return value ? format(new Date(value), 'd MMM yyyy', { locale: trLocale }) : ''
}

const exportColumns: ExportColumn<IncomingShipment>[] = [
  { header: 'Tedarikçi', value: (r) => r.supplier ?? '' },
  { header: 'İrsaliye/Fatura No', value: (r) => r.waybill_no ?? '' },
  { header: 'Ürün', value: (r) => r.product_name },
  { header: 'Adet', value: (r) => r.quantity },
  { header: 'Lot No', value: (r) => r.lot_no ?? '' },
  { header: 'SKT', value: (r) => fmtDate(r.expiry_date) },
  { header: 'Durum', value: (r) => incomingStatusLabel[r.status] },
  { header: 'Beklenen Tarih', value: (r) => fmtDate(r.expected_date) },
  { header: 'Teslim Tarihi', value: (r) => fmtDate(r.received_at) },
  { header: 'Not', value: (r) => r.note ?? '' },
]

/**
 * Stok Yönetimi > Ürün Sevkiyatı — tedarikçiden sipariş edilen / yolda olan /
 * gelen ürünlerin takibi (kullanıcı isteği, 2026-12-02). Kargo panelinin
 * tersi: "Teslim Alındı"ya geçiş stoğa GİRİŞ yapar (lot/SKT girildiyse yeni
 * parti açılır), geri almak aynı miktarı düşer (bkz. api.ts).
 */
export function IncomingShipmentsPanel() {
  const { data: shipments = [], isLoading } = useIncomingShipments()
  const updateStatus = useUpdateIncomingStatus()
  const deleteMutation = useDeleteIncomingShipment()
  const { confirm, dialog } = useConfirmDialog()
  const [filter, setFilter] = React.useState<Filter>('bekleyen')
  const [search, setSearch] = React.useState('')

  const counts = React.useMemo(() => {
    const pending = shipments.filter((s) => s.status !== 'teslim_alindi')
    return {
      bekleyen: pending.length,
      teslim: shipments.length - pending.length,
      tumu: shipments.length,
      pendingQty: pending.reduce((sum, s) => sum + s.quantity, 0),
    }
  }, [shipments])

  const visible = React.useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr')
    return shipments
      .filter((s) =>
        filter === 'tumu' ? true : filter === 'teslim' ? s.status === 'teslim_alindi' : s.status !== 'teslim_alindi',
      )
      .filter((s) =>
        !q
          ? true
          : [s.product_name, s.supplier, s.waybill_no, s.lot_no].some((v) => v?.toLocaleLowerCase('tr').includes(q)),
      )
      .sort((a, b) => {
        // Bekleyenlerde en yakın beklenen tarih üstte, teslim alınanlarda en yeni üstte.
        if (a.status !== 'teslim_alindi' && b.status !== 'teslim_alindi') {
          return (a.expected_date ?? '9999').localeCompare(b.expected_date ?? '9999')
        }
        return (b.received_at ?? b.created_at).localeCompare(a.received_at ?? a.created_at)
      })
  }, [shipments, filter, search])

  async function handleStatus(shipment: IncomingShipment, status: IncomingShipmentStatus) {
    if (status === shipment.status) return
    if (status === 'teslim_alindi' && shipment.product_id) {
      const ok = await confirm(`${shipment.product_name} × ${shipment.quantity} teslim alındı olarak işaretlensin ve stoğa eklensin mi?`)
      if (!ok) return
    }
    if (shipment.status === 'teslim_alindi' && shipment.product_id) {
      const ok = await confirm(`${shipment.product_name} × ${shipment.quantity} stoktan geri düşülsün mü?`)
      if (!ok) return
    }
    updateStatus.mutate({ shipment, status })
  }

  async function handleDelete(shipment: IncomingShipment) {
    const extra = shipment.status === 'teslim_alindi' ? ' (Stoğa eklenen miktar stokta kalır.)' : ''
    if (!(await confirm(`${shipment.product_name} kaydı silinsin mi?${extra}`))) return
    deleteMutation.mutate(shipment)
  }

  const today = format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(filterLabel) as Filter[]).map((f) => (
          <Button key={f} size="sm" variant={filter === f ? 'default' : 'outline'} onClick={() => setFilter(f)}>
            {filterLabel[f]} ({counts[f]})
          </Button>
        ))}
        <Input
          className="h-8 w-full sm:w-56"
          placeholder="Ürün, tedarikçi, irsaliye, lot ara…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="ml-auto flex items-center gap-2">
          <ExportMenu<IncomingShipment>
            title="Ürün Sevkiyatı / Gelen Ürünler"
            filename="gelen-urunler"
            rows={visible}
            columns={exportColumns}
          />
          <IncomingShipmentForm />
        </div>
      </div>

      {counts.bekleyen > 0 && (
        <p className="text-muted-foreground text-sm">
          Yolda / siparişte bekleyen: <span className="text-foreground font-medium">{counts.bekleyen} kalem</span>,
          toplam <span className="text-foreground font-medium">{counts.pendingQty} adet</span>
        </p>
      )}

      <Card>
        <CardContent className="p-0">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[34%]">Ürün</TableHead>
                <TableHead className="hidden w-[20%] md:table-cell">Tedarikçi / İrsaliye</TableHead>
                <TableHead className="hidden w-[14%] lg:table-cell">Lot / SKT</TableHead>
                <TableHead className="w-[11.5rem]">Durum</TableHead>
                <TableHead className="hidden w-[14%] sm:table-cell">Tarih</TableHead>
                <TableHead className="w-[5.5rem] text-right">İşlem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={6} className="text-muted-foreground py-8 text-center">
                    Yükleniyor...
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && visible.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-muted-foreground py-8 text-center">
                    {shipments.length === 0 ? 'Henüz gelen ürün kaydı yok' : 'Bu filtrede kayıt yok'}
                  </TableCell>
                </TableRow>
              )}
              {visible.map((s) => {
                const late = s.status !== 'teslim_alindi' && !!s.expected_date && s.expected_date < today
                return (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium break-words whitespace-normal">
                      {s.product_name} <span className="text-muted-foreground font-normal">× {s.quantity}</span>
                      {/* Dar ekranda gizlenen sütunların özeti */}
                      {(s.supplier || s.waybill_no) && (
                        <p className="text-muted-foreground text-xs font-normal md:hidden">
                          {[s.supplier, s.waybill_no].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {s.note && <p className="text-muted-foreground text-xs font-normal">{s.note}</p>}
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden break-words whitespace-normal md:table-cell">
                      {s.supplier ?? '—'}
                      {s.waybill_no && <p className="text-xs">No: {s.waybill_no}</p>}
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden whitespace-normal lg:table-cell">
                      {s.lot_no || s.expiry_date ? (
                        <>
                          {s.lot_no ?? '—'}
                          {s.expiry_date && <p className="text-xs">SKT: {fmtDate(s.expiry_date)}</p>}
                        </>
                      ) : (
                        '—'
                      )}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={s.status}
                        onValueChange={(v) => handleStatus(s, v as IncomingShipmentStatus)}
                        disabled={updateStatus.isPending}
                      >
                        <SelectTrigger className={cn('h-8 w-full font-medium', statusTriggerClass[s.status])}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {incomingStatusOptions.map((o) => (
                            <SelectItem key={o} value={o}>
                              {incomingStatusLabel[o]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="hidden whitespace-normal sm:table-cell">
                      {s.status === 'teslim_alindi' ? (
                        <span className="text-muted-foreground">
                          {fmtDate(s.received_at)}
                          <p className="text-xs">teslim</p>
                        </span>
                      ) : s.expected_date ? (
                        <span className={late ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                          {fmtDate(s.expected_date)}
                          <p className="text-xs">{late ? 'gecikti' : 'bekleniyor'}</p>
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <EditIncomingShipmentDialog shipment={s} />
                        <Button variant="ghost" size="icon" title="Sil" onClick={() => handleDelete(s)}>
                          <Trash2 className="text-destructive size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {dialog}
    </div>
  )
}
