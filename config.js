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

  // Real Google reviews, copied word for word. Newest first.
  // To add one, copy a line and change the text and name.
  reviews: [
    { name: "Sharon W.", about: "Manicure", text: "Ga bulldogs on my nails. Red tips black line." },
    { name: "Megg T.", about: "Manicure", text: "I wanna start off by saying the ladies in there were amazing. They did a great job on me and my daughter. They made sure that we were satisfied with the job. This was our first time there and we will definitely be going back." },
    { name: "X O", about: "", text: "I love this place! First time and I was sold. It is a very peaceful environment and they work very well. This is my new go to for sure!" },
    { name: "Leila T.", about: "", text: "BT nails is my favorite in town! Not fancy and overpriced. The best pedicure I've ever had. Kim is amazing and Cindy is too. Very strong hands! Tran does great SNS nails!" },
  ],
  googleListing: "https://www.google.com/maps?cid=16909752883477011857",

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
