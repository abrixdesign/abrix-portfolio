/* ============================================================
   Abrix store — عرض المنتجات + نقطة الطلب
   المنتجات بتتقري من assets/products.js
   ============================================================ */
(function () {
  "use strict";

  var products = Array.isArray(window.ABRIX_PRODUCTS) ? window.ABRIX_PRODUCTS : [];
  var grid = document.getElementById("products-grid");
  var note = document.getElementById("order-note");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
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
          '<button class="btn btn--primary" type="button" data-order="' + index + '">اطلب الآن</button>' +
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

  var noteTimer = null;
  function showNote(text) {
    if (!note) return;
    note.textContent = text;
    note.classList.add("is-on");
    window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(function () {
      note.classList.remove("is-on");
    }, 4600);
  }

  /* ============================================================
     نقطة الربط الوحيدة للطلب.
     كل أزرار «اطلب الآن» في الصفحة بتنادي الدالة دي، وخلاص.
     ORDER_ROUTE = "pending" لحد ما أبوبكر يختار:
       "form"     → فورم جوه الصفحة، والطلب يوصله على الإيميل
       "checkout" → دفع حقيقي على الصفحة
     مفيش أي رابط واتساب ولا mailto في الصفحة.
     ============================================================ */
  var ORDER_ROUTE = "pending";

  function submitOrder(product) {
    if (!product) return;

    if (ORDER_ROUTE === "pending") {
      showNote("طريقة الطلب لسه بتتجهز. " + product.name + " هيتاح قريب.");
      return;
    }

    // form: ابني حقول الطلب هنا (اسم، وسيلة تواصل، ملاحظات) وابعتهم.
    // checkout: حوّل على صفحة الدفع الخاصة بالمنتج.
  }
  window.submitOrder = submitOrder;

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-order]");
    if (!trigger) return;
    event.preventDefault();
    var index = Number(trigger.getAttribute("data-order"));
    submitOrder(products[index] || products[0]);
  });

  render();
})();
