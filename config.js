// ─────────────────────────────────────────────────────────────
//  EDIT YOUR SALON DETAILS HERE. Nothing else needs changing.
//  Anything left as "" or null is hidden on the site.
// ─────────────────────────────────────────────────────────────
const SALON = {
  name: "B T Nail & Tan",
  phone: "(770) 287-7777",
  address: "3290 Thompson Bridge Rd, Gainesville, GA 30506",
  landmark: "In Creek Stone Center",

  // The message form appears once there is an email or a number that gets texts.
  // The main phone is a landline, so do not put it in textPhone.
  // The "Email us" button also appears once there is an email.
  email: "",
  textPhone: "",

  // Leave as "" to hide a link
  instagram: "",
  facebook: "",

  // 24-hour times, or null for a closed day.
  hours: {
    Monday:    ["09:00", "19:00"],
    Tuesday:   ["09:00", "19:00"],
    Wednesday: ["09:00", "19:00"],
    Thursday:  ["09:00", "19:00"],
    Friday:    ["09:00", "19:00"],
    Saturday:  ["09:00", "19:00"],
    Sunday:    null,
  },
  hoursNote: "Holiday hours may be different, so call first.",
  timeZone: "America/New_York",

  // Prices. Leave a price as "" and the site says "Call for price".
  // Example: { name: "Manicure", price: "$20" } or price: "$45 and up"
  // Add more groups by copying a whole { group: ..., items: [...] } block.
  prices: [
    { group: "Nails", items: [
      { name: "Acrylic nails", price: "" },
      { name: "Pink & white", price: "" },
    ] },
    { group: "Hands and feet", items: [
      { name: "Manicure", price: "" },
      { name: "Spa pedicure", price: "" },
    ] },
  ],

  // Photos live in the images folder. Until a file exists, a drawing shows instead.
  // Add or remove lines to change how many photos there are.
  interior: [
    { file: "images/interior-1.jpg", alt: "Inside B T Nail & Tan" },
    { file: "images/interior-2.jpg", alt: "Inside B T Nail & Tan" },
    { file: "images/interior-3.jpg", alt: "Inside B T Nail & Tan" },
  ],
  nails: [
    { file: "images/nails-1.jpg", alt: "Example nails by B T Nail & Tan" },
    { file: "images/nails-2.jpg", alt: "Example nails by B T Nail & Tan" },
    { file: "images/nails-3.jpg", alt: "Example nails by B T Nail & Tan" },
    { file: "images/nails-4.jpg", alt: "Example nails by B T Nail & Tan" },
    { file: "images/nails-5.jpg", alt: "Example nails by B T Nail & Tan" },
    { file: "images/nails-6.jpg", alt: "Example nails by B T Nail & Tan" },
  ],
};
