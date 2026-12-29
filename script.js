{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Contact links and text, filled from config.js
  const number = SALON.phone.replace(/[^\d+]/g, "");
  const links = {
    tel: "tel:" + number,
    sms: SALON.textPhone && "sms:" + SALON.textPhone.replace(/[^\d+]/g, ""),
    mail: SALON.email && "mailto:" + SALON.email,
    map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SALON.name + ", " + SALON.address),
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
  $$("[data-message]").forEach((el) => (el.hidden = !links.sms && !links.mail));
  $("#send-sms").hidden = !links.sms;
  $("#send-mail").hidden = !links.mail;
  $("#year").textContent = new Date().getFullYear();

  // Hours, and whether the salon is open right now
  const now = new Date();
  const today = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][now.getDay()];
  const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const pretty = (t) => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`;
  };
  for (const [day, span] of Object.entries(SALON.hours || {})) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = day;
    dd.textContent = span ? `${pretty(span[0])} – ${pretty(span[1])}` : "Closed";
    if (day === today) row.className = "today";
    row.append(dt, dd);
    $("#hours").append(row);
  }
  const span = SALON.hours?.[today];
  const time = now.getHours() * 60 + now.getMinutes();
  const open = span && time >= mins(span[0]) && time < mins(span[1]);
  $("#status").hidden = $("#hours").hidden = !SALON.hours;
  $("#ask-hours").hidden = !!SALON.hours;
  $("#status").classList.toggle("open", !!open);
  $("#status").textContent = open ? `Open until ${pretty(span[1])}`
    : span && time < mins(span[0]) ? `Opens today at ${pretty(span[0])}`
    : span ? "Closed for the day" : "Closed today";

  // Photos: a drawing stands in until the image file exists
  const colors = [["#ffb3a7", "#d81e46"], ["#ffe3da", "#f0857c"], ["#c21a42", "#ffd0c4"], ["#ffc08a", "#e8502f"], ["#7d1231", "#ff8a80"], ["#ffd0c4", "#7d1231"]];
  const nail = (i) => {
    const [bg, polish] = colors[i % colors.length];
    return `<rect width="300" height="300" fill="${bg}"/>
      <g transform="rotate(24 150 150)">
        <path d="M88 380V120C88 20 212 20 212 120V380Z" fill="${polish}"/>
        <path d="M170 52C200 66 212 88 212 120V380H176C190 280 192 130 170 52Z" fill="#3a0a18" fill-opacity=".14"/>
        <path d="M110 210V124C110 96 118 78 132 68" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="11" stroke-linecap="round"/>
      </g>`;
  };
  const bottles = (y, from) => [0, 1, 2, 3, 4, 5, 6].map((n) => `<g transform="translate(${36 + n * 34} ${y})">
      <rect x="6" y="-42" width="10" height="22" rx="3" fill="#3a0a18"/>
      <rect y="-23" width="22" height="23" rx="6" fill="${["#d81e46", "#ff8a80", "#e8502f", "#7d1231", "#f29a90"][(n + from) % 5]}"/></g>`).join("");
  const rooms = [
    // Pedicure chair
    `<rect width="300" height="300" fill="#ffe3da"/><rect y="222" width="300" height="78" fill="#f0a593"/>
      <circle cx="222" cy="92" r="40" fill="#fff" stroke="#d98a7c" stroke-width="6"/>
      <ellipse cx="142" cy="262" rx="112" ry="10" fill="#3a0a18" fill-opacity=".18"/>
      <path d="M66 104q0-28 28-28t30 28l10 76H76Z" fill="#d81e46"/><path d="M112 82q12 6 12 22l10 76h-16Z" fill="#a80f38"/>
      <rect x="70" y="172" width="104" height="34" rx="15" fill="#d81e46"/><rect x="82" y="146" width="80" height="15" rx="7.5" fill="#7d1231"/>
      <path d="M78 204h88v56H78Z" fill="#7d1231"/><path d="M172 216h74l-9 44h-65Z" fill="#fff"/><ellipse cx="209" cy="217" rx="37" ry="7" fill="#ff8a80"/>`,
    // Polish shelves
    `<rect width="300" height="300" fill="#ffc9b8"/>${[92, 172, 252].map((y, n) => bottles(y, n * 2) + `<rect x="22" y="${y}" width="256" height="9" rx="3" fill="#a80f38"/>`).join("")}`,
    // Manicure table and lamp
    `<rect width="300" height="300" fill="#c21a42"/><rect y="236" width="300" height="64" fill="#7d1231"/>
      <path d="M150 0v66" stroke="#ffd0c4" stroke-width="4"/><path d="M104 104q0-42 46-42t46 42Z" fill="#ffd0c4"/>
      <path d="M58 180v90M242 180v90" stroke="#3a0a18" stroke-width="10" stroke-linecap="round"/>
      <rect x="34" y="168" width="232" height="16" rx="8" fill="#fff1ee"/><rect x="66" y="150" width="70" height="18" rx="9" fill="#ff8a80"/>
      <rect x="184" y="122" width="10" height="22" rx="3" fill="#3a0a18"/><rect x="176" y="142" width="26" height="26" rx="7" fill="#ff9a63"/>`,
  ];
  const showPhotos = (photos, holder, drawing) => photos.forEach((photo, i) => {
    const tile = document.createElement("figure");
    tile.className = "tile";
    tile.innerHTML = `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${drawing(i)}</svg><figcaption>Photo coming soon</figcaption>`;
    const img = new Image();
    img.alt = photo.alt;
    img.onload = () => tile.replaceChildren(img);
    img.src = photo.file;
    $(holder).append(tile);
  });
  showPhotos(SALON.interior, "#interior-photos", (i) => rooms[i % rooms.length]);
  showPhotos(SALON.nails, "#nail-photos", nail);

  // The form hands the message to the visitor's own texting or email app
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const when = $("#when").value.trim();
    const body = `Hi, this is ${$("#name").value.trim()}. ${$("#text").value.trim()}${when ? `\nPreferred time: ${when}` : ""}`;
    location.href = e.submitter?.value === "mail"
      ? `${links.mail}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(body)}`
      : `${links.sms}?&body=${encodeURIComponent(body)}`;
  });
}
