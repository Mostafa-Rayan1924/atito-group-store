# ATITO Group — متجر الأجهزة الكهربائية والمنزلية والمعدات والسكوترات

متجر إلكتروني عربي (RTL) بواجهة عملاء كاملة ولوحة تحكم، مبني على React + TypeScript + Vite.
المرحلة الحالية Frontend فقط: كل البيانات Mock وتُحفظ في `localStorage`، بدون Backend أو قاعدة بيانات أو مصادقة حقيقية.

- الموقع: https://atito-group-store.vercel.app
- لوحة التحكم: https://atito-group-store.vercel.app/dashboard (بيانات تجريبية: `owner@atito.group` / `atito1234`)

## التشغيل

```bash
npm install
npm run dev      # التطوير
npm run build    # بناء الإنتاج (dist)
npm run typecheck
```

## الأرقام والتواصل

- **رقم طلبات واتساب (المتجر): 01156581025** — يُقرأ من إعدادات المحل في لوحة التحكم، وكل أزرار الطلب تبني عليه.
- أرقام المحل: 01022074780 · 01212658094 · 01271474579
- العنوان: الإسماعيلية — https://goo.gl/maps/bkshuDVxNNsusVhG8
- فيسبوك: https://www.facebook.com/share/1BZNQ1PhtB/ · إنستجرام: https://www.instagram.com/atito_group · تيك توك: https://www.tiktok.com/@atitogroup01

> كل الطلبات تتوجه حاليًا إلى رقم المالك (01156581025). لما الموقع يظهر للعملاء يتم تبديل رقم الطلبات من لوحة التحكم ← إعدادات المحل بدون أي تعديل كود.

## البنية

```
src/
  components/   UI + layout + home + product + catalog + dashboard + brand (logo, product art) + icons
  pages/        صفحات المتجر + صفحات لوحة التحكم
  services/     طبقة الخدمات لكل كيان (getAll/getById/create/update/delete) + mockDb
  stores/       Zustand: cart, theme, auth, ui, toast
  hooks/        TanStack Query hooks + useCartDetails + useSeo
  data/         بيانات تجريبية (منتجات، أقسام، عروض، طلبات، إعدادات، محتوى)
  types/        Product, Category, Order, Offer, StoreSettings, ProductSpecification ...
```

## التحويل لـ Backend لاحقًا

كل قراءة/كتابة تمر عبر `src/services/*.service.ts`. للتحويل: ضع `VITE_DATA_SOURCE=api` و`VITE_API_URL`
في `.env` وبدّل تنفيذ الخدمات بنداءات HTTP — المكونات لا تحتوي على أي بيانات ثابتة.

## ملاحظات SEO

الموقع SPA (Vite). العناوين والأوصاف وOpen Graph وSchema.org (Product / LocalBusiness) تُحقن لكل صفحة،
لكن الزحف الذي لا يشغّل JavaScript يرى HTML الأساسي فقط. الحل الكامل هو خطوة prerender عند البناء.
