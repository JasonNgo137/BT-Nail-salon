{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Contact links and text, filled from config.js
  const number = SALON.phone.replace(/[^\d+]/g, "");
  const links = {
    tel: "tel:" + number,
    sms: "sms:" + number,
    mail: "mailto:" + SALON.email,
    map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("BT Nail Salon, " + SALON.address),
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
  $$("[data-sample]").forEach((el) => (el.hidden = !SALON.sample));
  $("#year").textContent = new Date().getFullYear();

  // Hours, and whether the salon is open right now
  const now = new Date();
  const today = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][now.getDay()];
  const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const pretty = (t) => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`;
  };
  for (const [day, span] of Object.entries(SALON.hours)) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = day;
    dd.textContent = span ? `${pretty(span[0])} – ${pretty(span[1])}` : "Closed";
    if (day === today) row.className = "today";
    row.append(dt, dd);
    $("#hours").append(row);
  }
  const span = SALON.hours[today];
  const time = now.getHours() * 60 + now.getMinutes();
  const open = span && time >= mins(span[0]) && time < mins(span[1]);
  $("#status").classList.toggle("open", !!open);
  $("#status").textContent = open ? `Open until ${pretty(span[1])}`
    : span && time < mins(span[0]) ? `Opens today at ${pretty(span[0])}`
    : span ? "Closed for the day" : "Closed today";

  // Photos: a glossy nail tile stands in until the image file exists
  const colors = [["#ffb3a7", "#d81e46"], ["#ffe3da", "#f0857c"], ["#c21a42", "#ffd0c4"], ["#ffc08a", "#e8502f"], ["#7d1231", "#ff8a80"]];
  SALON.photos.forEach((photo, i) => {
    const [bg, polish] = colors[i % colors.length];
    const tile = document.createElement("figure");
    tile.className = "tile";
    tile.innerHTML = `<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="300" fill="${bg}"/>
      <g transform="rotate(24 150 150)">
        <path d="M88 380V120C88 20 212 20 212 120V380Z" fill="${polish}"/>
        <path d="M170 52C200 66 212 88 212 120V380H176C190 280 192 130 170 52Z" fill="#3a0a18" fill-opacity=".14"/>
        <path d="M110 210V124C110 96 118 78 132 68" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="11" stroke-linecap="round"/>
      </g></svg><figcaption>Photo coming soon</figcaption>`;
    const img = new Image();
    img.alt = photo.alt;
    img.onload = () => tile.replaceChildren(img);
    img.src = photo.file;
    $("#gallery").append(tile);
  });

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
