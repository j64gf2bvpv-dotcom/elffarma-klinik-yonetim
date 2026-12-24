import { cargoItemAmount, cargoItemPaid, cargoPayState, type CargoPayState } from './api'
import type { CargoShipment } from '@/types/database'

export const cargoMoney = (n: number) => `${n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ₺`

export const payStateClass: Record<CargoPayState, string> = {
  paid: 'border-success/40 bg-success/10 text-success',
  unpaid: 'border-destructive/30 bg-destructive/5 text-destructive',
  partial: 'border-warning/50 bg-warning/10 text-warning-foreground',
}

/** Rozet yazısı: Ödendi / Ödenmedi / Kalan 1.500 ₺ */
export function payStateLabel(sh: CargoShipment): string {
  const state = cargoPayState(sh)
  if (state === 'paid') return 'Ödendi'
  if (state === 'unpaid') return 'Ödenmedi'
  return `Kalan ${cargoMoney(cargoItemAmount(sh) - cargoItemPaid(sh))}`
}
