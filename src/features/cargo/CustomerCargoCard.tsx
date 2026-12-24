import * as React from 'react'
import { format } from 'date-fns'
import { tr as trLocale } from 'date-fns/locale/tr'
import { Truck } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { useCargoShipments, useSetCargoItemPaid } from './hooks'
import { cargoItemAmount } from './api'
import type { CargoStatus } from '@/types/database'

const money = (n: number) => `${n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺`
const statusLabel: Record<CargoStatus, string> = { bekletiliyor: 'Bekletiliyor', gonderilecek: 'Gönderilecek', gonderildi: 'Gönderildi' }

/**
 * Cari Kart > Finans'ta doktorun kargo ürünleri (kullanıcı isteği, 2026-12-24: "kalan bakiye, kalan ürün, ödendi
 * ödenmedi ve borçlu olarak stok kargo bölümüne girildiğinde hem kargoda hem cari kart kısmında görülmeli").
 * Kargo listesiyle aynı kayıtlar — burada Ödendi/Ödenmedi değiştirmek kargoda da değişir; tahsilat cariye yazılır.
 */
export function CustomerCargoCard({ customerId }: { customerId: string }) {
  const { data: shipments = [] } = useCargoShipments()
  const setPaid = useSetCargoItemPaid()
  const items = React.useMemo(
    () => shipments.filter((s) => s.customer_id === customerId).sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [shipments, customerId],
  )
  if (items.length === 0) return null
  const total = items.reduce((t, s) => t + cargoItemAmount(s), 0)
  const paid = items.reduce((t, s) => t + (s.payment_id ? cargoItemAmount(s) : 0), 0)
  const waiting = items.filter((s) => s.status !== 'gonderildi').reduce((t, s) => t + s.quantity, 0)

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm">
          <Truck className="size-4" /> Kargo Ürünleri
        </CardTitle>
        <div className="flex flex-wrap gap-4 text-sm">
          <span>
            Toplam <b className="tabular-nums">{money(total)}</b>
          </span>
          <span className="text-success">
            Ödenen <b className="tabular-nums">{money(paid)}</b>
          </span>
          <span className={total - paid > 0 ? 'text-destructive' : 'text-success'}>
            Kalan Bakiye <b className="tabular-nums">{money(total - paid)}</b>
          </span>
          {waiting > 0 && (
            <span className="text-warning-foreground">
              Kalan Ürün <b>{waiting}</b>
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ürün</TableHead>
              <TableHead className="text-right">Adet</TableHead>
              <TableHead className="text-right">Tutar</TableHead>
              <TableHead>Ödeme</TableHead>
              <TableHead>Kargo</TableHead>
              <TableHead>Vade / Not</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((s) => {
              const amount = cargoItemAmount(s)
              return (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.product_name}</TableCell>
                  <TableCell className="text-right tabular-nums">{s.quantity}</TableCell>
                  <TableCell className="text-right tabular-nums">{amount > 0 ? money(amount) : '—'}</TableCell>
                  <TableCell>
                    {amount > 0 ? (
                      <button
                        type="button"
                        disabled={setPaid.isPending}
                        onClick={() => setPaid.mutate({ shipments: [s], paid: !s.payment_id })}
                        className={cn(
                          'rounded-full border px-2 py-0.5 text-xs font-medium',
                          s.payment_id ? 'border-success/40 bg-success/10 text-success' : 'border-destructive/30 bg-destructive/5 text-destructive',
                        )}
                      >
                        {s.payment_id ? 'Ödendi' : 'Ödenmedi'}
                      </button>
                    ) : (
                      <span className="text-muted-foreground text-xs">Fiyat yok</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap text-xs">
                    {statusLabel[s.status]}
                    {s.ship_date && ` · ${format(new Date(s.ship_date), 'd MMM', { locale: trLocale })}`}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {s.payment_due && <span className="whitespace-nowrap">{format(new Date(s.payment_due), 'd MMM yyyy', { locale: trLocale })}</span>}
                    {s.note && <p className="max-w-48 truncate" title={s.note}>{s.note}</p>}
                    {!s.payment_due && !s.note && '—'}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
