# Abrix — موقع البورتفوليو

صفحة واحدة (one page) بالعربي، RTL، بهوية Abrix. منشورة على GitHub Pages.

## بنية الملفات

```
index.html                     الصفحة
assets/css/style.css           التنسيق
assets/js/works-data.js        ← بيانات الأعمال (الملف الوحيد اللي بتعدّله)
assets/js/main.js              سلوك الصفحة (فلتر + معرض)
assets/img/works/              صور الأعمال
```

## كيف تبدّل أو تضيف عمل

1. حط الصور في `assets/img/works/` بنفس النمط:
   `<slug>-01.webp` ، `<slug>-02.webp` ، `<slug>-03.webp`
   مثال: `zaghloul-01.webp`

   المقاس المناسب: عرض 1200px، صيغة WebP، وزن أقل من 150KB.
   (لو الصورة PNG/JPG، حوّلها: `magick input.png -resize 1200x -quality 76 output.webp`)

2. افتح `assets/js/works-data.js` وضيف بلوك في `WORKS`:

```js
{
  slug: 'zaghloul',
  title: 'Zaghloul',
  categories: ['identity'],        // identity / social / motion / print
  line: 'سطر واحد يشرح المشروع.',
  cover: 'assets/img/works/zaghloul-01.webp',
  images: ['assets/img/works/zaghloul-01.webp', 'assets/img/works/zaghloul-02.webp']
}
```

3. احفظ. الفلتر بيتولّد لوحده من الأقسام الموجودة، فما بتظهر قسم فاضي.

## ملاحظات

- ما في أسعار في الموقع. كل باقة مكتوب فيها «تواصل للسعر».
- أزرار التواصل: cal.com/abrixdesign/consultation + واتساب +249 110 094 428.
- الصور الحالية هي أعمال من Behance، مؤقتة لحد ما توصل الصور الأصلية.
