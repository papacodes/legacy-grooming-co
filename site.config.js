// Legacy Grooming Co. — everything Khotso can change lives here.
// Empty strings hide the matching element on the page, so the site never shows a dead link.
//
// FRESHA LINKS: each service links to Fresha's booking flow with that service already
// chosen (`?offerItemId=s:<serviceId>`). The service IDs come from his Fresha menu; if he
// adds or renames a service in Fresha, copy the new ID across (or leave `fresha` empty and
// the button falls back to the full menu link below).
// `share=true&pId=...` marks these as his own links, so they don't carry Fresha's
// marketplace new-client fee.

(function () {
  var VENUE = "https://www.fresha.com/a/legacy-grooming-co-sandton-90-main-rd-paulshof-fourways-2191-h7jsx0it/booking";
  var TAG = "share=true&pId=2608266";
  var svc = function (id) { return VENUE + "?offerItemId=s:" + id + "&" + TAG; };

  window.LGC = {
    fresha: {
      venue: VENUE + "?menu=true&" + TAG,
      // Shown under the hero. Update now and then from his Fresha page.
      rating: "5.0",
      reviews: 58,
    },

    contact: {
      whatsapp: "27685727476",
      phone: "068 572 7476",
      instagram: "mapopotanebarber_rsa",
      tiktok: "khutsobarberman",
      email: "khotso457@gmail.com",
    },

    location: {
      name: "Legacy Grooming Co.",
      address: "90 Main Rd, Paulshof, Fourways, 2191",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=90%20Main%20Rd%2C%20Paulshof%2C%20Fourways%2C%202191",
    },

    // From his Fresha venue page (2026-12-01).
    hours: [
      ["Mon – Sat", "08:00 – 19:00"],
      ["Sun", "09:30 – 15:00"],
    ],

    // His Fresha menu (2026-12-01). price: rands; from: true shows "from R…".
    services: [
      { name: "Haircut", note: "Fade and shape.", minutes: 40, price: 200, fresha: svc("20907670") },
      { name: "Signature Haircut", note: "Fade with design art.", minutes: 60, price: 250, fresha: svc("20946520") },
      { name: "Signature Haircut & Colour", note: "Cut and design art, finished in colour.", minutes: 150, price: 500, fresha: svc("20946546") },
      { name: "Kids Haircut", note: "Under 7 years old.", minutes: 40, price: 150, fresha: svc("25451587") },
      { name: "Bald", note: "Clipper or razor shave.", minutes: 20, price: 120, from: true, fresha: svc("20914008") },
      { name: "Haircut & Dye", note: "Fade with black dye.", minutes: 60, price: 300, fresha: svc("20913930") },
      { name: "Haircut & Bleach", note: "Cut with bleached colour.", minutes: 70, price: 320, fresha: svc("20913982") },
      { name: "Hair Colouring", note: "Colour of your choice.", minutes: 100, price: 360, fresha: svc("21441057") },
      { name: "White Hair Colour", note: "Haircut, white colour and wash.", minutes: 120, price: 400, fresha: svc("20946472") },
      { name: "S-Curl & Cut", note: "Curl treatment and fade.", minutes: 95, price: 350, fresha: svc("23168710") },
      { name: "Pixie Cut", note: "Cut with relaxer and style.", minutes: 195, price: 550, fresha: svc("21629992") },
      { name: "Pixie Re-style", note: "", minutes: 95, price: 250, fresha: svc("25691433") },
      { name: "Hair Relaxer", note: "", minutes: 60, price: 250, fresha: svc("25543931") },
      { name: "Hair Wash", note: "", minutes: 30, price: 150, fresha: svc("23367686") },
    ],
  };
})();
