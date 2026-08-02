# أثر (Athar) — Frontend

الواجهة الأمامية لمنصة "أثر" — مكتبة رقمية عربية لبيع وقراءة الكتب الإلكترونية بمساعدة الذكاء الاصطناعي.

🔗 **الموقع المباشر**: https://athar-lac-nine.vercel.app/
🔗 **الـ API (Backend)**: https://athar-backend-xdye.onrender.com/

---

## التقنيات المستخدمة

- **React.js** (عبر Vite) — بناء الواجهة
- **React Router** — التنقل بين الصفحات
- **React Query (TanStack Query)** — إدارة جلب البيانات والتخزين المؤقت
- **React PDF** — عرض ملفات PDF وقراءتها داخل المتصفح
- **Framer Motion** — الحركات والانتقالات
- **Axios** — التواصل مع الـ API
- **Lucide React** — الأيقونات
- **@stripe/react-stripe-js** — نموذج الدفع الآمن
- **React Toastify** — رسائل التنبيه

---

## هيكلية المشروع

```
src/
├── api/           → دوال الاتصال بالـ Backend، موزعة حسب الموضوع
├── context/         → AuthContext (المصادقة) وThemeContext (الوضع الليلي/النهاري)
├── hooks/            → خطافات مخصصة (useBooks, useDebounce...)
├── components/       → مكونات قابلة لإعادة الاستخدام (books, reader, ai, admin...)
├── pages/            → صفحات الموقع الكاملة
├── routes/           → تعريف كل مسارات الموقع وحمايتها
├── utils/            → دوال مساعدة (بناء روابط الملفات، تنسيق التواريخ)
└── styles/           → متغيرات الثيم والأنماط العامة
```

---

## الإعداد والتشغيل محليًا

### 1. تثبيت الاعتماديات

```bash
npm install
```

### 2. إعداد المتغيرات البيئية

 `.env.development`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

 (`.env.production`)، 
```env
VITE_API_URL=https://athar-backend-xdye.onrender.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 3. تشغيل المشروع

```bash
npm run dev
```

الموقع بيشتغل افتراضيًا على `http://localhost:5173`.

### 4. البناء للإنتاج

```bash
npm run build
```

---

## الهوية البصرية

هوية "المخطوطة الرقمية" — حبر أخضر غامق (`#1F2B28`) وورق كريمي فاتح (`#F6F0E2`)، بلمسة ذهبية (`#B8892B`)، مع خط **Amiri** العربي الكلاسيكي للعناوين، ورمز زخرفي (❧) متكرر بالموقع يرمز لفكرة "الأثر" الذي يتركه القارئ. الموقع يدعم الوضع الليلي/النهاري بالكامل عبر متغيرات CSS.
