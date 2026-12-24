import * as React from 'react'

import { Button } from '@/components/ui/button'
import { CurrencyInput } from '@/components/ui/currency-input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { cargoItemAmount, cargoItemPaid, cargoPayState } from './api'
import { cargoMoney, payStateClass, payStateLabel } from './payState'
import { useSetCargoItemPayment } from './hooks'
import type { CargoShipment } from '@/types/database'

/**
 * Kargo kaleminin ödeme durumu rozeti — tıklayınca Ödendi / Ödenmedi / Kısmi ödeme seçilir (kullanıcı isteği,
 * 2026-12-24: "ödendi ödenmedi kalan bakiye yazmalı"). Kargo listesinde ve Cari Kart'ta aynı bileşen.
 */
export function PaymentStatusControl({ shipment }: { shipment: CargoShipment }) {
  const [open, setOpen] = React.useState(false)
  const total = cargoItemAmount(shipment)
  const paid = cargoItemPaid(shipment)
  const state = cargoPayState(shipment)
  const [partial, setPartial] = React.useState<number | undefined>(state === 'partial' ? paid : undefined)
  const mutation = useSetCargoItemPayment()

  function apply(amount: number) {
    mutation.mutate({ shipment, amount }, { onSuccess: () => setOpen(false) })
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={mutation.isPending}
          className={cn('rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', payStateClass[state])}
        >
          {payStateLabel(shipment)}
        </button>
      </PopoverTrigger>
      <PopoverContent className="grid w-64 gap-2 p-3" align="start">
        <p className="text-muted-foreground text-xs">
          {shipment.product_name} × {shipment.quantity} · Toplam <b className="text-foreground">{cargoMoney(total)}</b>
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" variant="outline" className={cn(state === 'paid' && payStateClass.paid)} onClick={() => apply(total)}>
            Ödendi
          </Button>
          <Button size="sm" variant="outline" className={cn(state === 'unpaid' && payStateClass.unpaid)} onClick={() => apply(0)}>
            Ödenmedi
          </Button>
        </div>
        <div className="grid gap-1">
          <p className="text-xs font-medium">Kısmi ödeme — ödenen tutar</p>
          <div className="flex gap-2">
            <CurrencyInput className="flex-1" value={partial} onChange={setPartial} placeholder="Ödenen" />
            <Button size="sm" disabled={!partial || partial <= 0} onClick={() => apply(partial ?? 0)}>
              Kaydet
            </Button>
          </div>
          {partial != null && partial > 0 && partial < total && (
            <p className="text-warning-foreground text-xs">Kalan bakiye: {cargoMoney(total - partial)}</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
