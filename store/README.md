# متجر أبريكس (Abrix Store)

صفحة واحدة عربي RTL بهوية أبريكس، جاهزة للنشر على GitHub Pages أو أي هوستنج ثابت.
مفيش أي مكتبات، ولا build step: افتح `index.html` وخلاص.

## الملفات

```
index.html                  الصفحة
favicon.svg                 أيقونة المتصفح
assets/styles.css           التصميم (ألوان وهوية أبريكس)
assets/app.js               عرض المنتجات + دالة الطلب submitOrder()
assets/products.js          بيانات المنتجات (ملف واحد)
assets/planner-2027-4x5.jpg صورة المنتج في الهيرو والكارت
assets/planner-2027-square.jpg صورة قسم «مين أبريكس»
assets/og-image.jpg         صورة المشاركة على واتساب/فيسبوك (1200×630)
```

## إضافة منتج جديد

1. حط صورة المنتج في `assets/` (الأفضل ١٠٨٠×١٣٥٠).
2. افتح `assets/products.js` وضيف سطر جديد جوه المصفوفة:

```js
{
  id: "my-product-id",
  name: "اسم المنتج",
  desc: "وصف قصير في سطرين.",
  features: ["نقطة أولى", "نقطة تانية"],
  price: "السعر أو مجاناً",
  free: false,
  badge: "جديد",
  image: "assets/my-product.jpg",
  imageAlt: "وصف الصورة",
  orderMessage: "اسم المنتج + أي تفاصيل مع الطلب"
}
```

الصفحة بتقرا الملف ده وحدها، فمفيش أي تعديل على `index.html`.

## طريقة الطلب (لسه مفتوحة)

كل أزرار «اطلب الآن» بتنادي دالة واحدة في `assets/app.js` اسمها `submitOrder`.
دلوقتي `ORDER_ROUTE = "pending"`، فالزرار بيطلع رسالة صغيرة إن الطلب لسه بيتجهز.
لما تتحدد الطريقة:

- فورم جوه الصفحة يوصلك على الإيميل → تنفيذها جوه `submitOrder` و`ORDER_ROUTE = "form"`.
- دفع حقيقي على الصفحة → `ORDER_ROUTE = "checkout"`.

مفيش أي رابط واتساب ولا mailto في الصفحة.

## النشر على GitHub Pages

1. افتح مستودع `abrix-portfolio` على GitHub.
2. Add file → Upload files، وارفع مجلد `store/` بكل محتوياته (index.html + assets + favicon.svg).
3. استنى دقيقة، والصفحة بتبقى على:
   `https://abrixdesign.github.io/abrix-portfolio/store/`

لو رفعت الصفحة على مسار تاني، عدّل `canonical` و`og:url` و`og:image` في `index.html`.

## ملاحظات

- الهوية: خلفية #071A14، أخضر غامق #0E4A34، زمردي #10B981، أصفر #FFDE00، نص #F2FBF6.
- الخطوط: IBM Plex Sans Arabic للنص وNoto Kufi Arabic للعناوين، من Google Fonts مع بدائل محلية.
- SEO: title وdescription وog tags وlang="ar" dir="rtl" جاهزين.
