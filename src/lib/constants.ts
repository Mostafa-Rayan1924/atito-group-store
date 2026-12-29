export const GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القليوبية',
  'الشرقية',
  'الدقهلية',
  'البحيرة',
  'المنوفية',
  'الغربية',
  'كفر الشيخ',
  'دمياط',
  'بورسعيد',
  'الإسماعيلية',
  'السويس',
  'شمال سيناء',
  'جنوب سيناء',
  'الفيوم',
  'بني سويف',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
  'البحر الأحمر',
  'الوادي الجديد',
  'مطروح',
]

export const ORDER_STATUS_META = {
  new: { label: 'طلب جديد', tone: 'brand' },
  contacting: { label: 'جاري التواصل', tone: 'amber' },
  confirmed: { label: 'تم تأكيد الطلب', tone: 'cyan' },
  preparing: { label: 'جاري التجهيز', tone: 'violet' },
  shipped: { label: 'تم الشحن', tone: 'sky' },
  completed: { label: 'مكتمل', tone: 'green' },
  cancelled: { label: 'ملغي', tone: 'red' },
} as const

export const SORT_OPTIONS = [
  { value: 'featured', label: 'المميز أولًا' },
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { value: 'price-desc', label: 'السعر: من الأعلى للأقل' },
  { value: 'best-selling', label: 'الأكثر طلبًا' },
] as const

export const DASHBOARD_CREDENTIALS = { email: 'owner@atito.group', password: 'atito1234' }
