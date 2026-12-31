/* ============================================================
   Abrix store — عرض المنتجات + أزرار الطلب على واتساب
   المنتجات بتتقري من assets/products.js
   ============================================================ */
(function () {
  "use strict";

  /* رقم أبريكس التجاري على واتساب — بدون + وبدون صفر */
  var WHATSAPP_NUMBER = "249110094428";

  var products = Array.isArray(window.ABRIX_PRODUCTS) ? window.ABRIX_PRODUCTS : [];
  var grid = document.getElementById("products-grid");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ============================================================
     نص الرسالة الجاهزة اللي بتفتح في واتساب.
     منتج مجاني: «أريد تحميل <اسم المنتج> مجاناً»
     منتج مدفوع: «أريد شراء <اسم المنتج> — الاسم: » والعميل بيكتب اسمه بعدها.
     تقدر تحدد نص مخصص لأي منتج من products.js عن طريق orderMessage.
     ============================================================ */
  function orderText(product) {
    if (!product) return "";
    if (product.orderMessage) return product.orderMessage;
    var name = product.name || "";
    return product.free
      ? "أريد تحميل " + name + " مجاناً"
      : "أريد شراء " + name + " — الاسم: ";
  }

  function orderLink(product) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(orderText(product));
  }

  function card(product, index) {
    var media =
      '<div class="card-media">' +
        '<img src="' + esc(product.image) + '" alt="' + esc(product.imageAlt || product.name) + '" ' +
             'loading="lazy" decoding="async" width="1080" height="1350">' +
      "</div>";

    var body =
      '<div class="card-body">' +
        (product.badge ? '<span class="card-tag">' + esc(product.badge) + "</span>" : "") +
        '<h3 class="card-title">' + esc(product.name) + "</h3>" +
        '<p class="card-desc">' + esc(product.desc) + "</p>" +
        (product.features && product.features.length
          ? '<ul class="card-features">' + product.features.map(function (f) {
              return "<li>" + esc(f) + "</li>";
            }).join("") + "</ul>"
          : "") +
        '<div class="card-foot">' +
          '<span class="price' + (product.free ? " price--free" : "") + '">' + esc(product.price) + "</span>" +
          '<div class="card-actions">' +
            (product.download
              ? '<a class="btn btn--primary" href="' + esc(product.download) + '" download="' + esc(product.downloadName || "") + '">حمّل مجاناً</a>' +
                '<a class="btn btn--ghost btn--sm" href="' + esc(orderLink(product)) + '" target="_blank" rel="noopener" data-order="' + index + '">اطلب في واتس</a>'
              : '<a class="btn btn--primary" href="' + esc(orderLink(product)) + '" target="_blank" rel="noopener" data-order="' + index + '">اطلب الآن</a>') +
          "</div>" +
        "</div>" +
      "</div>";

    return '<article class="card" id="' + esc(product.id) + '">' + media + body + "</article>";
  }

  function render() {
    if (!grid) return;
    if (!products.length) {
      grid.classList.remove("single");
      grid.innerHTML = '<p class="empty">مفيش منتجات منشورة حالياً. المنتجات الجديدة بتنزل هنا.</p>';
      return;
    }
    grid.classList.toggle("single", products.length === 1);
    grid.innerHTML = products.map(card).join("");
  }

  /* أزرار «اطلب الآن» الثابتة في الصفحة (الهيدر، الهيرو، الشريط السفلي)
     بتاخد نفس رابط واتساب بتاع المنتج الأول. */
  function wireStaticButtons() {
    var first = products[0];
    var nodes = document.querySelectorAll("[data-order]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.tagName !== "A") continue;
      var product = products[Number(node.getAttribute("data-order"))] || first;
      if (product) node.setAttribute("href", orderLink(product));
    }
  }

  /* أزرار التحميل المباشر (زرار الهيرو) بتاخد ملف المنتج المجاني */
  function wireDownloadButtons() {
    var nodes = document.querySelectorAll("[data-download]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.tagName !== "A") continue;
      var product = products[Number(node.getAttribute("data-download"))] || products[0];
      if (!product || !product.download) continue;
      node.setAttribute("href", product.download);
      node.setAttribute("download", product.downloadName || "");
      node.removeAttribute("target");
      node.removeAttribute("rel");
    }
  }

  render();
  wireStaticButtons();
  wireDownloadButtons();
})();
