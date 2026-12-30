// ─────────────────────────────────────────────────────────────
//  EDIT YOUR SALON DETAILS HERE. Nothing else needs changing.
//  Anything left as "" or null is hidden on the site.
// ─────────────────────────────────────────────────────────────
const SALON = {
  name: "B T Nail & Tan",
  phone: "(770) 287-7777",
  address: "3290 Thompson Bridge Rd, Gainesville, GA 30506",
  landmark: "In Creek Stone Center",

  // Online booking requests. Follow booking/README.md, then paste the link that
  // ends in /exec here. Until then, the request opens in the customer's own email
  // app, addressed to the email below (or asks them to call if that is empty too).
  bookingLink: "",

  // Everyone can see this address on the website.
  // FOR TESTING: change it to the salon's own email before sharing the site.
  email: "sekkerjason123@gmail.com",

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
  hoursNote: "Other holiday hours may be different, so call first.",

  // Closed on these every year. The dates work themselves out. You can also add
  // "Memorial Day", "Independence Day", "Labor Day" or "Christmas Eve".
  holidays: ["New Year's Day", "Thanksgiving", "Christmas"],

  // One-time days off, like vacation: ["2027-08-02", "2027-08-03"]
  closedDays: [],
  timeZone: "America/New_York",

  // Prices. Leave a price as "" and the site says "Call for price".
  // Example: { name: "Manicure", price: "$20" } or price: "$45 and up"
  // Add more groups by copying a whole { group: ..., items: [...] } block.
  // "tab" is the button the group sits under. A price like "$30+" shows as "$30 and up".
  prices: [
    { tab: "Hands and feet", group: "Manicures", items: [
      { name: "Classic manicure", price: "$13", about: "Shaping, cuticle trim, hand and arm massage, and polish" },
      { name: "Deluxe manicure", price: "$18", about: "Classic manicure plus a sugar scrub and mud mask" },
    ] },
    { tab: "Hands and feet", group: "Pedicures", items: [
      { name: "Classic pedicure", price: "$25", about: "Soak in a spa chair, shaping, cuticle trim, light exfoliation, massage, hot towels and polish" },
      { name: "Pedicure with callus removal", price: "$30", about: "Classic pedicure plus callus remover" },
      { name: "OPI deluxe pedicure", price: "$35", about: "Adds callus remover, a longer massage, and scrub, mask and lotion in your choice of scent" },
      { name: "Extra OPI deluxe pedicure", price: "$40", about: "OPI deluxe plus a hot stone leg and foot massage" },
    ] },
    { tab: "Gel and dip", group: "SNS dipping powder", items: [
      { name: "Full set, color", price: "$35+" },
      { name: "Full set, French", price: "$45+" },
    ] },
    { tab: "Gel and dip", group: "Shellac gel polish", items: [
      { name: "Gel manicure, color", price: "$30" },
      { name: "Gel manicure, French", price: "$35" },
      { name: "Gel polish change, color", price: "$25" },
      { name: "Gel polish change, French", price: "$30" },
      { name: "Gel on toes, color", price: "$25" },
      { name: "Gel on toes, French", price: "$30" },
      { name: "Gel removal", price: "$8" },
      { name: "Gel removal with manicure", price: "$18" },
    ] },
    { tab: "Full sets", group: "Full sets", items: [
      { name: "Acrylic", price: "$25" },
      { name: "UV gel", price: "$30+" },
      { name: "White tip with clear gel", price: "$33" },
      { name: "Solar nails (pink and white)", price: "$45+" },
    ] },
    { tab: "Full sets", group: "Fill-ins", items: [
      { name: "Acrylic", price: "$20+" },
      { name: "White tip", price: "$25+" },
      { name: "Solar nails (pink and white)", price: "$40+" },
    ] },
    { group: "Kids under 10", kids: true, items: [ // shown in the kids section
      { name: "Manicure", price: "$10+" },
      { name: "Pedicure", price: "$20+" },
      { name: "Polish change, color", price: "$7" },
      { name: "Polish change, French or American", price: "$8" },
    ] },
    { tab: "Extras", group: "Extras", items: [
      { name: "Polish change with cut, color", price: "$10" },
      { name: "Polish change with cut, French or American", price: "$15" },
      { name: "Nail repair", price: "$4 each" },
      { name: "Take off", price: "$10+" },
      { name: "Nail art", price: "$5+" },
    ] },
    { tab: "Waxing", group: "Waxing", items: [
      { name: "Eyebrows", price: "$8" },
      { name: "Lip", price: "$6" },
      { name: "Chin", price: "$6" },
      { name: "Face", price: "$30" },
      { name: "Underarms", price: "$20" },
      { name: "Lower legs", price: "$35+" },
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
