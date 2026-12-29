import type { Order, OrderItem, Product, StoreSettings } from '@/types'
import { formatPrice } from './format'

const line = '━━━━━━━━━━━━━━━'

export const toWa = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('20')) return digits
  if (digits.startsWith('0')) return `20${digits.slice(1)}`
  return digits
}

export const buildProductInquiry = (product: Product, settings: StoreSettings) => {
  const text = [
    `السلام عليكم ${settings.name} 👋`,
    'أنا مهتم بالمنتج ده وعايز أعرف السعر المتوفر:',
    '',
    `🔹 ${product.name}`,
    `🏷️ الماركة: ${product.brand}`,
    product.model ? `🔢 الموديل: ${product.model}` : '',
    `🔗 ${window.location.origin}/product/${product.slug}`,
    '',
    'ممكن تبعتولي السعر والتفاصيل؟',
  ]
    .filter(Boolean)
    .join('\n')
  return `https://wa.me/${toWa(settings.whatsapp)}?text=${encodeURIComponent(text)}`
}

const itemLine = (item: OrderItem) =>
  `• ${item.name} (${item.brand})\n   الكمية: ${item.qty} × ${
    item.price ? formatPrice(item.price) : 'السعر عند التواصل'
  }`

export const buildOrderMessage = (
  order: Pick<Order, 'items' | 'customer' | 'fulfillment' | 'total' | 'hasQuoteItems' | 'code'>,
  settings: StoreSettings,
) => {
  const { customer } = order
  const lines = [
    `🛒 *طلب جديد من موقع ${settings.name}*`,
    `رقم الطلب: ${order.code}`,
    line,
    '*🧾 المنتجات:*',
    ...order.items.map(itemLine),
    line,
    order.hasQuoteItems
      ? `الإجمالي المبدئي: ${formatPrice(order.total)}\n(في منتجات سعرها عند التواصل)`
      : `الإجمالي: ${formatPrice(order.total)}`,
    line,
    '*🚚 بيانات العميل:*',
    `الاسم: ${customer.name}`,
    `الموبايل: ${customer.phone}`,
    order.fulfillment === 'delivery'
      ? `العنوان: ${customer.governorate} - ${customer.area} - ${customer.address}`
      : 'طريقة الاستلام: استلام من المحل',
    customer.notes ? `ملاحظات: ${customer.notes}` : '',
    line,
    'من فضلك أكدوا الطلب وموعد التسليم 🙏',
  ].filter(Boolean)
  return lines.join('\n')
}

export const whatsappUrl = (phone: string, message?: string) =>
  `https://wa.me/${toWa(phone)}${message ? `?text=${encodeURIComponent(message)}` : ''}`
