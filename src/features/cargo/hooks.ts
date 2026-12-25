import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  fetchCargoShipments,
  createCargoShipment,
  updateCargoShipment,
  updateCargoShipmentStatus,
  markCargoShipped,
  setCargoItemPayment,
  revertCargoShipped,
  deleteCargoShipment,
  type CargoShipmentInput,
} from './api'
import type { CargoShipment, CargoStatus } from '@/types/database'

export function useCargoShipments() {
  return useQuery({ queryKey: ['cargo_shipments'], queryFn: fetchCargoShipments })
}

function invalidateCargo(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: ['cargo_shipments'] })
  queryClient.invalidateQueries({ queryKey: ['reminders'] })
  // Kargo kaydı/silme stoğu değiştiriyor — stok tablosu hemen güncellensin
  queryClient.invalidateQueries({ queryKey: ['products'] })
  queryClient.invalidateQueries({ queryKey: ['stock_movements'] })
  queryClient.invalidateQueries({ queryKey: ['sales'] })
  queryClient.invalidateQueries({ queryKey: ['payments'] })
  // Kargo o günkü sayımı da değiştiriyor (adet + not)
  queryClient.invalidateQueries({ queryKey: ['stock_count_items'] })
}

export function useCreateCargoShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CargoShipmentInput) => createCargoShipment(input),
    onSuccess: () => {
      invalidateCargo(queryClient)
      toast.success('Kargo kaydı eklendi')
    },
    onError: (error: Error) => toast.error('Eklenemedi', { description: error.message }),
  })
}

export function useUpdateCargoShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CargoShipmentInput> }) => updateCargoShipment(id, input),
    onSuccess: () => {
      invalidateCargo(queryClient)
      toast.success('Kargo kaydı güncellendi')
    },
    onError: (error: Error) => toast.error('Güncellenemedi', { description: error.message }),
  })
}

export function useUpdateCargoStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ shipment, status }: { shipment: CargoShipment; status: CargoStatus }) => {
      // "gonderildi" durumuna geçiş ayrı bir fonksiyon (markCargoShipped) —
      // stok düşümünü de tetikliyor. Zaten gönderilmiş bir kaydı tekrar
      // "gönderildi" yapmaya çalışmak stoktan ikinci kez düşürmesin diye
      // burada engelleniyor. "gonderildi"den GERİ dönüş de ayrı bir fonksiyon
      // (revertCargoShipped) — düşülen stoğu geri ekler (kullanıcı isteği,
      // 2026-08-24: durum her yöne serbestçe değiştirilebilmeli).
      if (status === shipment.status) return Promise.resolve(shipment)
      if (status === 'gonderildi') return markCargoShipped(shipment)
      if (shipment.status === 'gonderildi') return revertCargoShipped(shipment, status)
      return updateCargoShipmentStatus(shipment.id, status)
    },
    onSuccess: () => {
      invalidateCargo(queryClient)
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.success('Kargo durumu güncellendi')
    },
    onError: (error: Error) => toast.error('Güncellenemedi', { description: error.message }),
  })
}

export function useDeleteCargoShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (shipment: CargoShipment) => deleteCargoShipment(shipment),
    onSuccess: () => {
      invalidateCargo(queryClient)
      toast.success('Kargo kaydı silindi')
    },
    onError: (error: Error) => toast.error('Silinemedi', { description: error.message }),
  })
}

/** Birden çok kargo kaydını tek seferde siler — "Tümünü Sil" (kullanıcı isteği, 2026-12-21). */
export function useDeleteCargoShipments() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (shipments: CargoShipment[]) => {
      for (const sh of shipments) await deleteCargoShipment(sh)
      return shipments.length
    },
    onSuccess: (n) => {
      invalidateCargo(queryClient)
      toast.success(`${n} kargo kaydı silindi`)
    },
    onError: (error: Error) => {
      invalidateCargo(queryClient)
      toast.error('Silinemedi', { description: error.message })
    },
  })
}

/** Bir alıcının kargosundaki TÜM kalemlerin durumunu birlikte değiştirir — kargo tek paket gider
 * (kullanıcı isteği, 2026-12-21: "ürünler ayrı ayrı görünmesin, hepsi bir gidiyor"). */
export function useUpdateCargoStatusMany() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ shipments, status }: { shipments: CargoShipment[]; status: CargoStatus }) => {
      for (const shipment of shipments) {
        if (status === shipment.status) continue
        if (status === 'gonderildi') await markCargoShipped(shipment)
        else if (shipment.status === 'gonderildi') await revertCargoShipped(shipment, status)
        else await updateCargoShipmentStatus(shipment.id, status)
      }
    },
    onSuccess: () => {
      invalidateCargo(queryClient)
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.success('Kargo durumu güncellendi')
    },
    onError: (error: Error) => {
      invalidateCargo(queryClient)
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.error('Güncellenemedi', { description: error.message })
    },
  })
}

/** Kargo kaleminin ödenen tutarını ayarlar — tahsilat doktorun carisine yazılır/silinir (2026-12-24). */
export function useSetCargoItemPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ shipment, amount }: { shipment: CargoShipment; amount: number }) => setCargoItemPayment(shipment, amount),
    onSuccess: () => {
      invalidateCargo(queryClient)
      toast.success('Ödeme güncellendi — cariye işlendi')
    },
    onError: (error: Error) => {
      invalidateCargo(queryClient)
      toast.error('Ödeme güncellenemedi', { description: error.message })
    },
  })
}

