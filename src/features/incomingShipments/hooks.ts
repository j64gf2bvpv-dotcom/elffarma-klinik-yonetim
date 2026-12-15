import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  fetchIncomingShipments,
  createIncomingShipment,
  updateIncomingShipment,
  updateIncomingStatus,
  markIncomingReceived,
  revertIncomingReceived,
  deleteIncomingShipment,
  type IncomingShipmentInput,
} from './api'
import type { IncomingShipment, IncomingShipmentStatus } from '@/types/database'

export function useIncomingShipments() {
  return useQuery({ queryKey: ['incoming_shipments'], queryFn: fetchIncomingShipments })
}

function invalidateIncoming(queryClient: ReturnType<typeof useQueryClient>, stockToo = false) {
  queryClient.invalidateQueries({ queryKey: ['incoming_shipments'] })
  queryClient.invalidateQueries({ queryKey: ['reminders'] })
  if (stockToo) {
    queryClient.invalidateQueries({ queryKey: ['products'] })
    queryClient.invalidateQueries({ queryKey: ['product_lots'] })
    queryClient.invalidateQueries({ queryKey: ['stock_movements'] })
  }
}

export function useCreateIncomingShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ input, status }: { input: IncomingShipmentInput; status: IncomingShipmentStatus }) =>
      createIncomingShipment(input, status),
    onSuccess: (_d, { status }) => {
      invalidateIncoming(queryClient, status === 'teslim_alindi')
      toast.success(status === 'teslim_alindi' ? 'Ürün stoğa eklendi' : 'Gelen ürün kaydı eklendi')
    },
    onError: (error: Error) => toast.error('Eklenemedi', { description: error.message }),
  })
}

export function useUpdateIncomingShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<IncomingShipmentInput> }) => updateIncomingShipment(id, input),
    onSuccess: () => {
      invalidateIncoming(queryClient)
      toast.success('Kayıt güncellendi')
    },
    onError: (error: Error) => toast.error('Güncellenemedi', { description: error.message }),
  })
}

export function useUpdateIncomingStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ shipment, status }: { shipment: IncomingShipment; status: IncomingShipmentStatus }) => {
      // "Teslim alındı"ya geçiş stoğa giriş yapar, geri dönüş aynı miktarı
      // düşer — aynı kaydın iki kez stoğa eklenmemesi için burada ayrılıyor.
      if (status === shipment.status) return Promise.resolve(shipment)
      if (status === 'teslim_alindi') return markIncomingReceived(shipment)
      if (shipment.status === 'teslim_alindi') return revertIncomingReceived(shipment, status)
      return updateIncomingStatus(shipment.id, status)
    },
    onSuccess: (_d, { status }) => {
      invalidateIncoming(queryClient, true)
      toast.success(status === 'teslim_alindi' ? 'Teslim alındı — stoğa eklendi' : 'Durum güncellendi')
    },
    onError: (error: Error) => toast.error('Güncellenemedi', { description: error.message }),
  })
}

export function useDeleteIncomingShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (shipment: IncomingShipment) => deleteIncomingShipment(shipment),
    onSuccess: () => {
      invalidateIncoming(queryClient)
      toast.success('Kayıt silindi')
    },
    onError: (error: Error) => toast.error('Silinemedi', { description: error.message }),
  })
}
