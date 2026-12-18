# RASHA | رَشّة

موقع صفحة واحدة لماركة عطور، بـ HTML وCSS وJavaScript بس (من غير أي مكتبات ومن غير Backend).
كل حاجة بتشتغل أوفلاين: الخطوط والصور موجودة جوه المشروع، مفيش أي حاجة بتتحمل من النت.

**Tagline:** Every Drop Tells a Story.

---

## 1. تشغيل الموقع

دوس دبل كليك على `index.html` وهيفتح في المتصفح على طول.

لو عايز تشغله على سيرفر محلي (أحسن للتجربة، وكمان بيشبه اللي هيحصل على GitHub Pages):

```bash
python3 -m http.server 8000
# بعدها افتح: http://localhost:8000
```

---

## 2. شكل الملفات

```
rasha/
├── index.html            كل الصفحة (Navbar / Hero / Categories / Best Sellers / About / Contact / Footer)
├── css/
│   ├── fonts.css         تعريف الخطوط (@font-face) من ملفات assets/fonts
│   └── styles.css        كل التصميم: المتغيرات، المكونات، الريسبونسيف
├── js/
│   └── main.js           قائمة الموبايل + فلترة العطور + أنيميشن الظهور + فورم واتساب
└── assets/
    ├── fonts/            8 ملفات خطوط woff2 (Playfair / Merriweather / Cairo / Amiri)
    └── img/
        ├── hero-bottle.svg     زجاجة الهيرو
        ├── bottle-gold.svg     RASHA GOLD
        ├── bottle-rose.svg     RASHA ROSE
        ├── bottle-night.svg    RASHA NIGHT
        ├── bottle-vanilla.svg  RASHA VANILLA
        ├── bottle-pure.svg     RASHA PURE
        └── favicon.svg         أيقونة التاب
```

**ترتيب التحميل في `index.html` مهم:** `fonts.css` الأول، بعدها `styles.css`، والجافاسكريبت في الآخر بـ `defer`.

---

## 3. إزاي تغيّر حاجة

### رقم الواتساب
الرقم مكتوب بصيغة دولية بدون `+`: `201022619531`.
دور على `201022619531` في `index.html` و`js/main.js` وبدّله برقمك لو اتغير.
كل لينكات الطلب بتبدأ بـ `https://wa.me/201022619531?text=...` والجزء اللي بعد `text=` هو الرسالة الجاهزة (مكتوبة بصيغة URL encoded).

### الأسعار
كل سعر جوه كارت المنتج:
```html
<p class="card__price"><span dir="ltr">1,450 EGP</span> <span class="card__size">١٠٠ مل</span></p>
```
غيّر الرقم هنا، وكمان غيّره في رسالة الواتساب بتاعة نفس المنتج (`1450` في اللينك) عشان الاتنين يفضلوا متطابقين.

### صورة المنتج
كل منتج ليه `<img src="assets/img/bottle-gold.svg">`.
عشان تحط صورة حقيقية: حط الصورة في `assets/img/` وغيّر الـ `src`، وخلي الصورة مربعة أو طولية بنسبة قريبة من 3:5 وبخلفية شفافة أو فاتحة.

### إضافة منتج جديد
انسخ كارت `<article class="card">` كامل، وغيّر:
- `data-category` → `men` أو `women` أو `unisex` (عشان الفلترة تشتغل)
- `h3` الاسم، `.card__ar` الاسم بالعربي، `.card__notes` النوتات
- السعر واللينكات

مش محتاج تلمس الجافاسكريبت، الفلترة بتقرا من `data-category` لوحدها.

### الكلام والنصوص
كل النصوص جوه `index.html` مباشرة. النصوص الإنجليزية اللي عايزها تتقرا من الشمال لليمين خلي عليها `dir="ltr"` (زي `hero__title` و`hero__lead`).

---

## 4. التصميم (Design tokens)

كل الألوان والمسافات في أول `css/styles.css` جوه `:root`:

| المتغير | القيمة | الاستخدام |
|---|---|---|
| `--bg` | `#F7F3ED` | خلفية الصفحة |
| `--ink` | `#202020` | العناوين والزرار الغامق |
| `--gold` | `#C5A46D` | اللون الذهبي (CTA، الخطوط الرفيعة) |
| `--gold-deep` | `#A5834A` | ذهبي أغمق للنصوص الصغيرة |
| `--card` | `#FFFFFF` | الكروت |
| `--text` | `#555555` | نص المحتوى |

الخطوط:
- **Playfair Display** — العناوين الكبيرة (Latin)
- **Merriweather** — النص الإنجليزي
- **Amiri** — النص العربي
- **Cairo** — أزرار وواجهة (UI)

عشان تغيّر خط: عدّل `css/fonts.css` و`--font-*` في `styles.css`.

---

## 5. الأنيميشن

- **الزجاجة في الهيرو:** `@keyframes float` (بتطلع وتنزل 16px + دوران بسيط).
- **البتلات:** `@keyframes drift`.
- **زرار الواتساب العايم:** `@keyframes pulse` (دايرة بتكبر وتختفي).
- **ظهور السكشنات:** `.reveal` + `IntersectionObserver` في `main.js` (بتتحرك أول ما تنزل عليها).

كل الحركة بتتوقف تلقائيًا لو المستخدم مفعّل **Reduce motion** في جهازه (`prefers-reduced-motion`).

---

## 6. الريسبونسيف

- موبايل: عمود واحد، منيو همبرجر، كروت الأقسام في صفوف.
- تابلت (560px+): منتجان في الصف.
- ديسكتوب (900px+): النافبار كامل، الهيرو عمودين.
- شاشات كبيرة (1000px+): 3 منتجات في الصف، والصف الأخير بيتوسّط لوحده.

---

## 7. النشر على GitHub Pages

```bash
git init
git add .
git commit -m "RASHA website"
git branch -M main
git remote add origin https://github.com/USERNAME/rasha.git
git push -u origin main
```

بعدها: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
الموقع هيبقى على `https://USERNAME.github.io/rasha/`.

ملحوظة: كل المسارات نسبية (`assets/...` مش `/assets/...`) عشان تشتغل في أي فولدر.

---

## 8. ملاحظات

- **الأسعار بالجنيه المصري** ومكتوبة في الفوتر كمان.
- **الصور SVG** مرسومة بالكود، عشان كده حجمها صغير وبتبان حادة على أي شاشة. تقدر تبدلها بصور حقيقية في أي وقت.
- **الطلب كله على واتساب** — مفيش سلة ولا دفع على الموقع، وده أبسط وأسرع لماركة لسه بتبدأ.
- **مفيش أي بيانات بتتجمع** من الزائر، مفيش Cookies ولا Analytics.
- لو ضفت لينك إنستجرام أو فيسبوك، ضيفه في `.site-footer__nav`.

---

© 2026 RASHA | رَشّة
