const egp = new Intl.NumberFormat('ar-EG', {
  style: 'decimal',
  maximumFractionDigits: 0,
})

export const formatNumber = (n: number) => egp.format(n)

export const formatPrice = (n?: number | null) =>
  typeof n === 'number' && Number.isFinite(n) ? `${formatNumber(n)} ج.م` : 'السعر عند التواصل'

export const discountPercent = (price?: number | null, compareAt?: number | null) => {
  if (!price || !compareAt || compareAt <= price) return 0
  return Math.round(((compareAt - price) / compareAt) * 100)
}

const dateFmt = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })
const dateTimeFmt = new Intl.DateTimeFormat('ar-EG', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

export const formatDate = (iso: string) => dateFmt.format(new Date(iso))
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso))

export const timeAgo = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 1) return 'الآن'
  if (mins < 60) return `منذ ${mins} دقيقة`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `منذ ${hours} ساعة`
  const days = Math.round(hours / 24)
  if (days < 30) return `منذ ${days} يوم`
  return formatDate(iso)
}

export const slugify = (input: string) =>
  input
    .trim()
    .replace(/[\s/\\]+/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '')
    .replace(/-+/g, '-')
    .toLowerCase() || `item-${Math.random().toString(36).slice(2, 7)}`

export const normalizePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('20')) return digits
  if (digits.startsWith('0')) return `20${digits.slice(1)}`
  return digits
}
