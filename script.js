{

  // Price list: everything shows at first, and the buttons narrow it down
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  const ALL = "All services";
  const emojis = { [ALL]: "🌸", "Hands and feet": "💅🦶", "Gel and dip": "✨", "Full sets": "💎", Extras: "🎨", Waxing: "🍯", Manicures: "💅", Pedicures: "🦶" };
  const emoji = (name) => {
    const e = make("span", emojis[name] || "");
    e.className = "emoji";
    e.setAttribute("aria-hidden", "true");
    return e;
  };
  const show = (choice) => {
    for (const b of $$(".tab")) b.setAttribute("aria-pressed", b.dataset.choice === choice);
    for (const g of $$("#menu [data-tab]")) g.hidden = choice !== ALL && g.dataset.tab !== choice;
    $("#menu .menu").classList.toggle("one", $$("#menu [data-tab]:not([hidden])").length === 1);
  };
  for (const { tab, group, items, kids } of SALON.prices) {
    const list = document.createElement("dl");
    for (const { name, price, about } of items) {
      const row = document.createElement("div");
      const dd = make("dd", price ? price.replace("+", "") : "Call for price");
      if (price.endsWith("+")) dd.append(make("small", " and up"));
      const dt = make("dt", name);
      if (about) dt.append(make("small", about));
      row.append(dt, dd);
      list.append(row);
    }
    if (kids) {
      $("#kids-menu").append(list);
      continue;
    }
    const box = document.createElement("div");
    box.dataset.tab = tab;
    const title = make("h3", group);
    if (emojis[group] && group !== tab) title.append(" ", emoji(group));
    box.append(title, list);
    $("#menu .menu").append(box);
  }
  const choices = [ALL, ...new Set(SALON.prices.filter((g) => !g.kids).map((g) => g.tab))];
  choices.forEach((choice) => {
    const button = make("button", choice);
    button.prepend(emoji(choice));
    button.dataset.choice = choice;
    button.type = "button";
    button.className = "tab";
    button.addEventListener("click", () => {
      show(choice);
      const row = $("#tabs"); // slide the picked pill, and a peek of the next ones, into view
      row.scrollTo({ left: button.offsetLeft - row.offsetLeft - 60, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    $("#tabs").append(button);
  });
  show(ALL);

  // Hours, and whether the salon is open right now
  // The clock at the salon, wherever the visitor is
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: SALON.timeZone }));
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
  const shapes = {
    almond: "M106 212C106 256 194 256 194 212V136C194 86 168 36 150 28C132 36 106 86 106 136Z",
    coffin: "M106 212C106 256 194 256 194 212V130L178 34Q177 28 171 28H129Q123 28 122 34L106 130Z",
    short: "M106 212C106 256 194 256 194 212V142C194 100 176 88 150 88S106 100 106 142Z",
  };
  // shape, polish, French tip color (or ""), skin, background
  const sets = [
    ["almond", "#c01f2b", "", "#edc3a8", "#f3e2d8"],
    ["coffin", "#f3c9bd", "#fffdfa", "#e3ae90", "#8d4a48"],
    ["short", "#651a26", "", "#f0cbb3", "#e3b9ab"],
    ["almond", "#fffaf5", "", "#b67c5b", "#7a2430"],
    ["short", "#f3c9bd", "#c01f2b", "#edc3a8", "#d9a99b"],
    ["coffin", "#651a26", "", "#e3ae90", "#f0ddd2"],
  ];
  const nail = (i) => {
    const [shape, polish, tip, skin, bg] = sets[i % sets.length];
    const d = shapes[shape];
    return `<clipPath id="nail-${i}"><path d="${d}"/></clipPath>
      <rect width="300" height="300" fill="${bg}"/>
      <g transform="rotate(24 150 150)">
        <path d="M86 420V196C86 116 214 116 214 196V420Z" fill="${skin}"/>
        <path d="M188 146Q214 160 214 196V420H184Q200 280 188 146Z" fill="#5c2a1c" fill-opacity=".14"/>
        <path d="M112 330Q150 342 188 330M118 344Q150 354 182 344" fill="none" stroke="#5c2a1c" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
        <path d="${d}" fill="#5c2a1c" fill-opacity=".2" transform="translate(5 6)"/>
        <g clip-path="url(#nail-${i})">
          <path d="${d}" fill="${polish}"/>
          ${tip ? `<path d="M90 0H210V${shape === "short" ? 134 : 120}Q150 ${shape === "short" ? 96 : 76} 90 ${shape === "short" ? 134 : 120}Z" fill="${tip}"/>` : ""}
          <path d="M172 20C196 90 196 180 170 260H210V20Z" fill="#2a0a0c" fill-opacity=".12"/>
          <path d="M122 206V146C122 124 126 110 134 ${shape === "short" ? 106 : 88}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="9" stroke-linecap="round"/>
        </g>
      </g>`;
  };
  const bottles = (y, from) => [0, 1, 2, 3, 4, 5, 6].map((n) => `<g transform="translate(${36 + n * 34} ${y})">
      <rect x="6" y="-42" width="10" height="22" rx="3" fill="#5c332c"/>
      <rect y="-23" width="22" height="23" rx="6" fill="${["#c97b78", "#e2b9a0", "#a81f28", "#5c332c", "#fffaf2"][(n + from) % 5]}"/></g>`).join("");
  const rooms = [
    // Pedicure chair
    `<rect width="300" height="300" fill="#eedccf"/><rect y="222" width="300" height="78" fill="#d9b3a3"/>
      <circle cx="222" cy="92" r="40" fill="#fff" stroke="#a8655a" stroke-width="6"/>
      <ellipse cx="142" cy="262" rx="112" ry="10" fill="#5c332c" fill-opacity=".18"/>
      <path d="M66 104q0-28 28-28t30 28l10 76H76Z" fill="#c97b78"/><path d="M112 82q12 6 12 22l10 76h-16Z" fill="#a8655a"/>
      <rect x="70" y="172" width="104" height="34" rx="15" fill="#c97b78"/><rect x="82" y="146" width="80" height="15" rx="7.5" fill="#5c332c"/>
      <path d="M78 204h88v56H78Z" fill="#5c332c"/><path d="M172 216h74l-9 44h-65Z" fill="#fff"/><ellipse cx="209" cy="217" rx="37" ry="7" fill="#e2b9a0"/>`,
    // Polish shelves
    `<rect width="300" height="300" fill="#ecd3c5"/>${[92, 172, 252].map((y, n) => bottles(y, n * 2) + `<rect x="22" y="${y}" width="256" height="9" rx="3" fill="#a8655a"/>`).join("")}`,
    // Manicure table and lamp
    `<rect width="300" height="300" fill="#d9b3a3"/><rect y="236" width="300" height="64" fill="#5c332c"/>
      <path d="M150 0v66" stroke="#fffdf9" stroke-width="4"/><path d="M104 104q0-42 46-42t46 42Z" fill="#fffdf9"/>
      <path d="M58 180v90M242 180v90" stroke="#5c332c" stroke-width="10" stroke-linecap="round"/>
      <rect x="34" y="168" width="232" height="16" rx="8" fill="#fffaf2"/><rect x="66" y="150" width="70" height="18" rx="9" fill="#e2b9a0"/>
      <rect x="184" y="122" width="10" height="22" rx="3" fill="#5c332c"/><rect x="176" y="142" width="26" height="26" rx="7" fill="#c97b78"/>`,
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

  // Reviews
  for (const { name, about, text } of SALON.reviews) {
    const card = document.createElement("figure");
    const by = make("figcaption", name);
    card.className = "glass";
    by.append(make("small", about ? `${about}, Google review` : "Google review"));
    card.append(make("blockquote", `“${text}”`), by);
    $("#review-list").append(card);
  }

  // Appointment requests go to the salon's own script, which emails them (see booking/)
  for (const { group, items } of SALON.prices) {
    const set = document.createElement("optgroup");
    set.label = group;
    for (const { name } of items) set.append(new Option(name, `${group}: ${name}`));
    $("#service").append(set);
  }
  // No bookingLink yet: the request goes through the customer's email app, or a phone call
  const online = !!(SALON.bookingLink || SALON.email);
  for (const el of $$("[data-online]")) el.hidden = !online;
  for (const el of $$("[data-offline]")) el.hidden = online;
  for (const el of $$("#form label[data-online] :is(input, textarea)")) el.disabled = !online;
  $("#email-soon").hidden = !!SALON.email;
  if (!SALON.bookingLink) $("label[for=email]").hidden = $("#email").disabled = true; // they write from their own address

  // A round choice: a radio button that looks like a chip
  const chip = (name, value, text, label) => {
    const wrap = make("label", "");
    const input = document.createElement("input");
    Object.assign(input, { type: "radio", name, value, required: true });
    if (label) input.setAttribute("aria-label", label);
    wrap.className = "chip";
    wrap.append(input, make("span", text));
    return wrap;
  };
  const longDay = (d) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const dayAt = (n) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n, 12);
  const slots = (d) => {
    const span = SALON.hours?.[d.toLocaleDateString("en-US", { weekday: "long" })];
    const list = [];
    if (span) for (let m = mins(span[0]); m < mins(span[1]); m += 30) {
      if (d.toDateString() !== now.toDateString() || m > time) list.push(pretty(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`));
    }
    return list;
  };

  // Five weeks, starting with this one. Past and closed days can't be picked.
  for (const d of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) $("#days").append(make("b", d));
  const first = -now.getDay();
  const month = (d) => d.toLocaleDateString("en-US", { month: "long" });
  $("#months").textContent = [...new Set([month(now), month(dayAt(first + 34))])].join(" and ");
  for (let n = first; n < first + 35; n++) {
    const d = dayAt(n);
    const cell = chip("day", longDay(d), d.getDate(), longDay(d));
    if (n === 0) cell.classList.add("now");
    if (d.getDate() === 1) cell.lastChild.prepend(make("small", d.toLocaleDateString("en-US", { month: "short" })));
    const input = cell.firstChild;
    input.disabled = n < 0 || !slots(d).length;
    input.addEventListener("change", () => {
      const before = $("[name=time]:checked")?.value;
      $("#times").replaceChildren(...slots(d).map((t) => chip("time", t, t)));
      for (const t of $$("[name=time]")) t.checked = t.value === before;
      $("#times").scrollLeft = 0;
      $("#time-hint").hidden = true;
    });
    $("#days").append(cell);
  }
  const label = () => {
    const day = $("[name=day]:checked")?.value, at = $("[name=time]:checked")?.value;
    const when = day && at ? `${day} at ${at.replace(" ", "\u00a0")}` : "";
    $("#call-time").textContent = when ? `Call to book ${when}` : "Call to book";
    $("#send").textContent = when ? `Request ${when}` : "Send request";
  };
  $("#form").addEventListener("change", label);
  $("#form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!online) return;
    if (!SALON.bookingLink) {
      const f = new FormData(e.target);
      const body = ["Name: " + f.get("name"), "Phone: " + f.get("phone"), "Day: " + f.get("day"), "Time: " + f.get("time"), "Service: " + (f.get("service") || "Not sure yet"), "Message: " + (f.get("message") || "None")].join("\r\n");
      location.href = `mailto:${SALON.email}?subject=${encodeURIComponent(`Appointment request: ${f.get("name")}, ${f.get("day")}, ${f.get("time")}`)}&body=${encodeURIComponent(body)}`;
      $("#result").textContent = `Almost done! Press send in the email that just opened. Nothing opened? Call us at ${SALON.phone}.`;
      return;
    }
    const data = new URLSearchParams(new FormData(e.target));
    $("#send").disabled = true;
    $("#result").textContent = "Sending...";
    try {
      const answer = await (await fetch(SALON.bookingLink, { method: "POST", body: data })).json();
      if (!answer.ok) throw new Error("not sent");
      e.target.reset();
      $("#times").replaceChildren();
      $("#time-hint").hidden = false;
      label();
      $("#result").textContent = "Got it! We'll contact you to confirm. You're not booked until you hear from us.";
    } catch {
      $("#result").textContent = `We couldn't confirm that your request was sent. Please call us at ${SALON.phone}.`;
    }
    $("#send").disabled = false;
  });
}
