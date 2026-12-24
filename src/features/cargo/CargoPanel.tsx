import * as React from 'react'
import { format } from 'date-fns'
import { tr as trLocale } from 'date-fns/locale/tr'
import { Pencil, Trash2 } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSalesReps } from '@/features/salesReps/hooks'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { CargoForm, EditCargoGroupDialog } from './CargoForm'
import { useCargoShipments, useUpdateCargoStatusMany, useDeleteCargoShipment, useDeleteCargoShipments, useSetCargoItemPaid } from './hooks'
import { cargoItemAmount } from './api'
import type { CargoShipment, CargoStatus } from '@/types/database'
import { cn } from '@/lib/utils'

const statusLabel: Record<CargoStatus, string> = {
  bekletiliyor: 'Bekletiliyor',
  gonderilecek: 'Gönderilecek',
  gonderildi: 'Gönderildi',
}

const money = (n: number) => `${n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺`
const fmtDate = (d: string | null | undefined) => (d ? format(new Date(d), 'd MMM yyyy', { locale: trLocale }) : '—')

const statusOptions: CargoStatus[] = ['bekletiliyor', 'gonderilecek', 'gonderildi']

const statusTriggerClass: Record<CargoStatus, string> = {
  bekletiliyor: 'border-secondary/40 bg-secondary/40 text-secondary-foreground',
  gonderilecek: 'border-warning/40 bg-warning/10 text-warning-foreground',
  gonderildi: 'border-success/40 bg-success/10 text-success',
}

/**
 * Stok Yönetimi > Kargo — listede sadece alıcı adı, ürünler, satış personeli,
 * tarih ve vade görünür; telefon/adres düzenleme penceresinde (kullanıcı isteği,
 * 2026-12-22: "telefon numarası ve adresi stok menüsünde görünmesin").
 * "Durum" bir Select ile HER yöne serbestçe değiştirilebilir (kullanıcı
 * isteği, 2026-08-24 — önceden sadece ileri yönde, ok/onay ikonlarıyla
 * değiştirilebiliyordu, "Gönderildi"ye geldikten sonra geri dönüş hiç yoktu).
 * Stok kargo kaydı girildiği an düşülür; durum değişikliği stoğu etkilemez (2026-12-22).
 */
export function CargoPanel() {
  const { data: shipments = [], isLoading } = useCargoShipments()
  const { data: salesReps = [] } = useSalesReps()
  const updateStatusMany = useUpdateCargoStatusMany()
  const setPaid = useSetCargoItemPaid()
  const deleteMutation = useDeleteCargoShipment()
  const deleteManyMutation = useDeleteCargoShipments()
  // Düzenlenen kargo, grubun ilk kaydının id'siyle tutulur
  const [editingKey, setEditingKey] = React.useState<string | null>(null)
  const repName = React.useMemo(() => new Map(salesReps.map((r) => [r.id, r.name])), [salesReps])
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
                <TableHead>Satış Personeli</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead>Vade / Not</TableHead>
                <TableHead className="text-right">Kalan Bakiye</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead className="text-right">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={8} className="text-muted-foreground py-8 text-center">
                    Yükleniyor...
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && shipments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-muted-foreground py-8 text-center">
                    Henüz kargo kaydı yok
                  </TableCell>
                </TableRow>
              )}
              {groups.map((group) => {
                // Tek kargo = tek satır (kullanıcı isteği, 2026-12-21: "ürünler ayrı ayrı görünmesin,
                // hepsi bir gidiyor, bekliyor ya da bekletiliyor"): ürünler aynı hücrede alt alta,
                // durum tek seçimle bütün kalemlere birlikte uygulanır.
                const first = group[0]
                const statuses = [...new Set(group.map((g) => g.status))]
                const status = statuses.length === 1 ? statuses[0] : undefined
                const repId = group.find((g) => g.sales_rep_id)?.sales_rep_id
                const due = group.find((g) => g.payment_due)?.payment_due
                const note = group.find((g) => g.note)?.note
                const total = group.reduce((t, g) => t + cargoItemAmount(g), 0)
                const rest = group.reduce((t, g) => t + (g.payment_id ? 0 : cargoItemAmount(g)), 0)
                const priced = group.some((g) => Number(g.unit_price ?? 0) > 0)
                return (
                  <TableRow key={first.id}>
                    <TableCell className="align-middle font-medium">
                      {first.recipient_name}
                    </TableCell>
                    <TableCell>
                      <ul className="grid gap-0.5">
                        {group.map((sh) => (
                          <li key={sh.id} className="group/item flex items-center gap-1 text-muted-foreground">
                            <span>
                              {sh.product_name} × {sh.quantity}
                            </span>
                            {Number(sh.unit_price ?? 0) > 0 && (
                              <>
                                <span className="text-foreground tabular-nums">· {money(cargoItemAmount(sh))}</span>
                                <button
                                  type="button"
                                  disabled={setPaid.isPending}
                                  title={sh.payment_id ? 'Ödenmedi yap — tahsilat cariden kaldırılır' : 'Ödendi yap — tutar tahsilat olarak cariye yazılır'}
                                  onClick={() => setPaid.mutate({ shipments: [sh], paid: !sh.payment_id })}
                                  className={cn(
                                    'ml-1 rounded-full border px-2 py-0.5 text-xs font-medium',
                                    sh.payment_id ? 'border-success/40 bg-success/10 text-success' : 'border-destructive/30 bg-destructive/5 text-destructive',
                                  )}
                                >
                                  {sh.payment_id ? 'Ödendi' : 'Ödenmedi'}
                                </button>
                              </>
                            )}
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
                    <TableCell className="text-muted-foreground">{(repId && repName.get(repId)) || '—'}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">{fmtDate(first.ship_date)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      <span className="whitespace-nowrap">{fmtDate(due)}</span>
                      {note && (
                        <p className="max-w-40 truncate text-xs" title={note}>
                          {note}
                        </p>
                      )}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {!priced ? (
                        <span className="text-muted-foreground">—</span>
                      ) : (
                        <>
                          <p className={cn('font-semibold tabular-nums', rest > 0 ? 'text-destructive' : 'text-success')}>
                            {rest > 0 ? money(rest) : 'Ödendi'}
                          </p>
                          <p className="text-muted-foreground text-xs tabular-nums">Toplam {money(total)}</p>
                        </>
                      )}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={status}
                        onValueChange={(value) => updateStatusMany.mutate({ shipments: group, status: value as CargoStatus })}
                        disabled={updateStatusMany.isPending}
                      >
                        <SelectTrigger className={cn('h-8 w-36 font-medium', status && statusTriggerClass[status])}>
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
