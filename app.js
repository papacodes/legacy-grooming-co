(function () {
  var C = window.LGC || {};
  var F = C.fresha || {}, K = C.contact || {}, L = C.location || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function wa(text) {
    if (!K.whatsapp) return "";
    return "https://wa.me/" + K.whatsapp + "?text=" + encodeURIComponent(text);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function external(a, href) {
    a.href = href; a.target = "_blank"; a.rel = "noopener";
  }

  // Service menu. Link order: service-specific Fresha link > venue link > WhatsApp > disabled.
  var list = $("#svc-list");
  (C.services || []).forEach(function (s) {
    var li = document.createElement("li");
    li.className = "svc";
    var href = s.fresha || F.venue || wa("Hi, I'd like to book a " + s.name + ".");
    var price = typeof s.price === "number"
      ? '<span class="price">' + (s.from ? "<small>from</small> " : "") + "R" + s.price.toLocaleString("en-ZA") + "</span>"
      : '<span class="price tbc">Price on<br>booking</span>';
    li.innerHTML =
      "<div><h3>" + esc(s.name) + (s.minutes ? " <small>" + s.minutes + " min</small>" : "") + "</h3>" +
      (s.note ? "<p>" + esc(s.note) + "</p>" : "") + "</div>" + price +
      '<a class="svc-book">' + (href ? "Book" : "Soon") + "</a>";
    var a = $(".svc-book", li);
    if (href) { external(a, href); a.setAttribute("aria-label", "Book " + s.name); }
    else a.setAttribute("aria-disabled", "true");
    list.appendChild(li);
  });

  // General "Book" buttons go straight to Fresha when the venue link exists,
  // otherwise they scroll to the service menu.
  if (F.venue) $$("[data-book]").forEach(function (a) { external(a, F.venue); });

  // Links that only show when their value is configured.
  var links = {
    instagram: K.instagram && "https://instagram.com/" + K.instagram,
    maps: L.mapsUrl,
    "whatsapp-academy": wa("Hi, I'm interested in the Legacy Grooming Co. Academy.")
  };
  Object.keys(links).forEach(function (k) {
    $$('[data-href="' + k + '"]').forEach(function (a) {
      if (links[k]) a.href = links[k]; else a.remove();
    });
    $$('[data-show="' + k + '"]').forEach(function (el) { el.hidden = !links[k]; });
  });

  if (L.address) { var ad = $("#address"); ad.textContent = L.address; ad.className = ""; }

  var hrs = $("#hours");
  (C.hours || []).forEach(function (h) {
    hrs.insertAdjacentHTML("beforeend", "<dt>" + esc(h[0]) + "</dt><dd>" + esc(h[1]) + "</dd>");
  });

  var icon = {
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
    ph: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    tt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 5"/></svg>',
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    em: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'
  };
  var contact = $("#contact");
  [
    K.whatsapp && [icon.wa, "WhatsApp us", wa("Hi Legacy Grooming Co.")],
    K.phone && [icon.ph, K.phone, "tel:" + K.phone.replace(/\s/g, "")],
    K.instagram && [icon.ig, "@" + K.instagram, links.instagram],
    K.tiktok && [icon.tt, "@" + K.tiktok, "https://www.tiktok.com/@" + K.tiktok],
    K.email && [icon.em, K.email, "mailto:" + K.email]
  ].filter(Boolean).forEach(function (c) {
    contact.insertAdjacentHTML("beforeend", '<li><a href="' + esc(c[2]) + '"' +
      (/^https?:/.test(c[2]) ? ' target="_blank" rel="noopener"' : "") + ">" + c[0] + esc(c[1]) + "</a></li>");
  });

  // Rating proof under the hero, linking to his Fresha reviews.
  var proof = $("#proof");
  if (proof && F.rating && F.venue) {
    external(proof, F.venue);
    proof.innerHTML = '<span class="stars" aria-hidden="true">★★★★★</span> ' + esc(F.rating) +
      " on Fresha" + (F.reviews ? " · " + esc(F.reviews) + " reviews" : "");
    proof.hidden = false;
  }

  // Adakin credit band: glow follows the pointer.
  var band = $(".credit-band");
  if (band) band.addEventListener("pointermove", function (e) {
    var r = band.getBoundingClientRect();
    band.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
  });

  $("#yr").textContent = new Date().getFullYear();

  // Nav background, mobile book bar, scroll reveals.
  var nav = $("#nav"), bar = $("#bookbar"), hero = $(".hero");
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("solid", y > 40);
    var nearEnd = window.innerHeight + y > document.body.scrollHeight - 200;
    bar.classList.toggle("show", y > hero.offsetHeight * 0.7 && !nearEnd);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
