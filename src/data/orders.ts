import type { CustomizedBoxSelection } from '@/types/box-builder'

export type OrderStatus = 'pending' | 'preparing' | 'delivered'

export type OrderLine = {
  itemId: string
  quantity: number
}

export type Order = {
  remoteId?: string
  id: string
  customer: string
  phone: string
  address: string
  lines: OrderLine[]
  deliveryDate: string
  deliverySlot: string
  status: OrderStatus
  note?: string
  pricing?: { subtotal: number; delivery: number; giftFee: number; total: number }
  customizedBoxes?: CustomizedBoxSelection[]
  giftMessage?: string
  createdAt: string
}

export const ORDER_STATUSES: OrderStatus[] = ['pending', 'preparing', 'delivered']

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  preparing: 'Preparing',
  delivered: 'Delivered',
}

export const DELIVERY_SLOTS = ['7:00–8:00', '8:00–9:00', '9:00–10:00', '10:00–11:00'] as const

/** Clean production slate: no fake demo orders. */
export const createSeedOrders = (): Order[] => []
