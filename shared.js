// Used by index.html and directions.html
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Contact links and text, filled from config.js
const number = SALON.phone.replace(/[^\d+]/g, "");
const place = encodeURIComponent(SALON.name + ", " + SALON.address);
const links = {
  tel: "tel:" + number,
  sms: SALON.textPhone && "sms:" + SALON.textPhone.replace(/[^\d+]/g, ""),
  mail: SALON.email && "mailto:" + SALON.email,
  map: "directions.html",
  google: "https://www.google.com/maps/dir/?api=1&destination=" + place,
  apple: "https://maps.apple.com/?daddr=" + place,
  listing: SALON.googleListing,
  instagram: SALON.instagram,
  facebook: SALON.facebook,
};
$$("[data-link]").forEach((a) => {
  const url = links[a.dataset.link];
  if (!url) return (a.hidden = true);
  a.href = url;
  if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
});
$$("[data-text]").forEach((el) => (el.textContent = SALON[el.dataset.text]));
$("#year").textContent = new Date().getFullYear();
