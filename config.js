// ─────────────────────────────────────────────────────────────
//  EDIT YOUR SALON DETAILS HERE. Nothing else needs changing.
//  Everything below is SAMPLE info until you replace it.
// ─────────────────────────────────────────────────────────────
const SALON = {
  sample: true, // change to false once your real details are in (hides the "sample" notes)

  phone: "(555) 555-0123",
  email: "hello@example.com",
  address: "123 Main Street, Your City, ST 00000",

  // Leave as "" to hide a link
  instagram: "",
  facebook: "",

  // 24-hour times, or null for closed
  hours: {
    Monday:    ["09:30", "19:00"],
    Tuesday:   ["09:30", "19:00"],
    Wednesday: ["09:30", "19:00"],
    Thursday:  ["09:30", "19:00"],
    Friday:    ["09:30", "19:00"],
    Saturday:  ["09:00", "18:00"],
    Sunday:    null,
  },

  // Photos live in the images folder. Until a file exists, a drawing shows instead.
  // Add or remove lines to change how many photos there are.
  interior: [
    { file: "images/interior-1.jpg", alt: "Inside BT Nail Salon" },
    { file: "images/interior-2.jpg", alt: "Inside BT Nail Salon" },
    { file: "images/interior-3.jpg", alt: "Inside BT Nail Salon" },
  ],
  nails: [
    { file: "images/nails-1.jpg", alt: "Example nails by BT Nail Salon" },
    { file: "images/nails-2.jpg", alt: "Example nails by BT Nail Salon" },
    { file: "images/nails-3.jpg", alt: "Example nails by BT Nail Salon" },
    { file: "images/nails-4.jpg", alt: "Example nails by BT Nail Salon" },
    { file: "images/nails-5.jpg", alt: "Example nails by BT Nail Salon" },
    { file: "images/nails-6.jpg", alt: "Example nails by BT Nail Salon" },
  ],
};
