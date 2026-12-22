import * as React from 'react'
import { format } from 'date-fns'
import { tr as trLocale } from 'date-fns/locale/tr'
import { Pencil, Trash2 } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useProducts } from '@/features/stock/hooks'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { CargoForm, EditCargoGroupDialog } from './CargoForm'
import { useCargoShipments, useUpdateCargoStatusMany, useDeleteCargoShipment, useDeleteCargoShipments } from './hooks'
import type { CargoShipment, CargoStatus } from '@/types/database'
import { cn } from '@/lib/utils'

const statusLabel: Record<CargoStatus, string> = {
  bekletiliyor: 'Bekletiliyor',
  gonderilecek: 'Gönderilecek',
  gonderildi: 'Gönderildi',
}

const statusOptions: CargoStatus[] = ['bekletiliyor', 'gonderilecek', 'gonderildi']

const statusTriggerClass: Record<CargoStatus, string> = {
  bekletiliyor: 'border-secondary/40 bg-secondary/40 text-secondary-foreground',
  gonderilecek: 'border-warning/40 bg-warning/10 text-warning-foreground',
  gonderildi: 'border-success/40 bg-success/10 text-success',
}

/**
 * Stok Yönetimi > Kargo — hoca/müşteri, ürün ve gönderim tarihi bilgisiyle
 * kargo takibi. "Stok Durumu" o an products.current_quantity'ye bakılarak
 * CANLI hesaplanır (kaydedilmiş bir alan değil) — bkz. useProducts('') join'i.
 * "Durum" bir Select ile HER yöne serbestçe değiştirilebilir (kullanıcı
 * isteği, 2026-08-24 — önceden sadece ileri yönde, ok/onay ikonlarıyla
 * değiştirilebiliyordu, "Gönderildi"ye geldikten sonra geri dönüş hiç yoktu).
 * Stok kargo kaydı girildiği an düşülür; durum değişikliği stoğu etkilemez (2026-12-22).
 */
export function CargoPanel() {
  const { data: shipments = [], isLoading } = useCargoShipments()
  const { data: products = [] } = useProducts('')
  const updateStatusMany = useUpdateCargoStatusMany()
  const deleteMutation = useDeleteCargoShipment()
  const deleteManyMutation = useDeleteCargoShipments()
  // Düzenlenen kargo, grubun ilk kaydının id'siyle tutulur
  const [editingKey, setEditingKey] = React.useState<string | null>(null)
  const productById = React.useMemo(() => new Map(products.map((p) => [p.id, p])), [products])
  const { confirm, dialog } = useConfirmDialog()

  // Aynı alıcıya aynı gün giden kalemler tek isim altında toplanır (kullanıcı
  // isteği, 2026-12-21: "burada tek isim olacak") — isim hücresi rowSpan ile
  // gruptaki tüm ürün satırlarını kaplar; durum/tarih/işlemler kalem başına kalır.
  const groups = React.useMemo(() => {
    const map = new Map<string, CargoShipment[]>()
    for (const sh of shipments) {
      const key = `${sh.recipient_name.trim().toLocaleLowerCase('tr-TR')}|${sh.ship_date ?? ''}`
      map.set(key, [...(map.get(key) ?? []), sh])
    }
    return [...map.values()]
  }, [shipments])
  const editingGroup = editingKey ? groups.find((g) => g[0].id === editingKey) : undefined

  async function handleDeleteMany(list: CargoShipment[], label: string) {
    if (list.length === 0) return
    if (
      !(await confirm(`${label} — ${list.length} kargo kaydı silinsin mi? (Gönderilmemiş kargoların ürünleri stoğa geri eklenir; gönderilmişlerin sadece kaydı silinir.)`, {
        title: 'Tümünü Sil',
        confirmLabel: 'Tümünü Sil',
        variant: 'destructive',
      }))
    )
      return
    deleteManyMutation.mutate(list)
  }

  async function handleDelete(shipment: CargoShipment) {
    if (!(await confirm(`${shipment.recipient_name} için kargo kaydı silinsin mi?`))) return
    deleteMutation.mutate(shipment)
  }

  return (
    <div className="grid gap-4">
      <div className="flex justify-end gap-2">
        {shipments.length > 0 && (
          <Button
            variant="outline"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            disabled={deleteManyMutation.isPending}
            onClick={() => handleDeleteMany(shipments, 'Listedeki TÜM kargolar')}
          >
            <Trash2 /> Tümünü Sil
          </Button>
        )}
        <CargoForm />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alıcı</TableHead>
                <TableHead>Ürün</TableHead>
                <TableHead>Stok Durumu</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>Gönderim Tarihi</TableHead>
                <TableHead className="text-right">İşlemler</TableHead>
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
              {!isLoading && shipments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-muted-foreground py-8 text-center">
                    Henüz kargo kaydı yok
                  </TableCell>
                </TableRow>
              )}
              {groups.map((group) => {
                // Tek kargo = tek satır (kullanıcı isteği, 2026-12-21: "ürünler ayrı ayrı görünmesin,
                // hepsi bir gidiyor, bekliyor ya da bekletiliyor"): ürünler aynı hücrede alt alta,
                // durum tek seçimle bütün kalemlere birlikte uygulanır.
                const first = group[0]
                const phone = group.find((g) => g.phone)?.phone
                const address = group.find((g) => g.address)?.address
                const statuses = [...new Set(group.map((g) => g.status))]
                const status = statuses.length === 1 ? statuses[0] : undefined
                // Ürün kargoya girildiği an stoktan düşüldüğü için (2026-12-22) burada
                // "yeterli stok var mı" değil, düşüşten sonra stok eksiye kaldı mı bakılır.
                const missing = group.filter((sh) => {
                  const product = sh.product_id ? productById.get(sh.product_id) : undefined
                  return product ? product.current_quantity < 0 : false
                })
                const anyLinked = group.some((sh) => sh.product_id && productById.get(sh.product_id))
                return (
                  <TableRow key={first.id}>
                    <TableCell className="align-middle font-medium">
                      {first.recipient_name}
                      {(phone || address) && (
                        <p className="text-muted-foreground max-w-56 truncate text-xs">{[phone, address].filter(Boolean).join(' · ')}</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <ul className="grid gap-0.5">
                        {group.map((sh) => (
                          <li key={sh.id} className="group/item flex items-center gap-1 text-muted-foreground">
                            <span>
                              {sh.product_name} × {sh.quantity}
                            </span>
                            {group.length > 1 && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-6 opacity-0 transition-opacity group-hover/item:opacity-100"
                                title="Bu ürünü kargodan çıkar"
                                onClick={() => handleDelete(sh)}
                              >
                                <Trash2 className="size-3.5 text-destructive" />
                              </Button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </TableCell>
                    <TableCell>
                      {!anyLinked ? (
                        <span className="text-muted-foreground">—</span>
                      ) : missing.length === 0 ? (
                        <Badge variant="success">Stoktan Düşüldü</Badge>
                      ) : (
                        <Badge variant="destructive" title={missing.map((m) => m.product_name).join(', ')}>
                          Stok Eksi{group.length > 1 ? ` (${missing.length})` : ''}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={status}
                        onValueChange={(value) => updateStatusMany.mutate({ shipments: group, status: value as CargoStatus })}
                        disabled={updateStatusMany.isPending}
                      >
                        <SelectTrigger className={cn('h-8 w-40 font-medium', status && statusTriggerClass[status])}>
                          <SelectValue placeholder="Karışık" />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((s) => (
                            <SelectItem key={s} value={s}>
                              {statusLabel[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {first.ship_date ? format(new Date(first.ship_date), 'd MMM yyyy', { locale: trLocale }) : '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <Button variant="ghost" size="icon" title="Düzenle" onClick={() => setEditingKey(first.id)}>
                          <Pencil className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Kargoyu sil"
                          disabled={deleteManyMutation.isPending}
                          onClick={() => (group.length === 1 ? handleDelete(first) : handleDeleteMany(group, first.recipient_name))}
                        >
                          <Trash2 className="size-4 text-destructive" />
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
      {editingGroup && <EditCargoGroupDialog key={editingKey} group={editingGroup} open onOpenChange={(o) => !o && setEditingKey(null)} />}
      {dialog}
    </div>
  )
}
