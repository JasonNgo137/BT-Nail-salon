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
  // Days off: yearly holidays and one-time closed days from config.js
  const nth = (date, weekday, n) => date.getDay() === weekday && Math.ceil(date.getDate() / 7) === n;
  const isHoliday = {
    "New Year's Day": (d) => d.getMonth() === 0 && d.getDate() === 1,
    "Memorial Day": (d) => d.getMonth() === 4 && d.getDay() === 1 && d.getDate() > 24,
    "Independence Day": (d) => d.getMonth() === 6 && d.getDate() === 4,
    "Labor Day": (d) => d.getMonth() === 8 && nth(d, 1, 1),
    "Thanksgiving": (d) => d.getMonth() === 10 && nth(d, 4, 4),
    "Christmas Eve": (d) => d.getMonth() === 11 && d.getDate() === 24,
    "Christmas": (d) => d.getMonth() === 11 && d.getDate() === 25,
  };
  const holidays = SALON.holidays.filter((name) => isHoliday[name]);
  const holidayOn = (d) => holidays.find((name) => isHoliday[name](d));
  const iso = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  const hoursOn = (d) => holidayOn(d) || SALON.closedDays.includes(iso(d)) ? null
    : SALON.hours?.[d.toLocaleDateString("en-US", { weekday: "long" })];
  if (holidays.length) $("[data-text=hoursNote]").prepend(`Closed on ${new Intl.ListFormat("en-US").format(holidays)}. `);
  for (const [day, span] of Object.entries(SALON.hours || {})) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = day;
    const off = day === today && !hoursOn(now); // a holiday changes today's row
    dd.textContent = span && !off ? `${pretty(span[0])} – ${pretty(span[1])}` : "Closed";
    if (day === today) row.className = "today";
    row.append(dt, dd);
    $("#hours").append(row);
  }
  const span = hoursOn(now);
  const time = now.getHours() * 60 + now.getMinutes();
  const open = span && time >= mins(span[0]) && time < mins(span[1]);
  $("#status").hidden = $("#hours").hidden = !SALON.hours;
  $("#ask-hours").hidden = !!SALON.hours;
  $("#status").classList.toggle("open", !!open);
  $("#status").textContent = open ? `Open until ${pretty(span[1])}`
    : span && time < mins(span[0]) ? `Opens today at ${pretty(span[0])}`
    : span ? "Closed for the day"
    : holidayOn(now) ? `Closed today for ${holidayOn(now)}` : "Closed today";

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
  // No bookingLink yet: the request goes through the customer's email app, or a phone call
  const online = !!(SALON.bookingLink || SALON.email);
  for (const el of $$("[data-online]")) el.hidden = !online;
  for (const el of $$("[data-offline]")) el.hidden = online;
  for (const el of $$("#form label[data-online] :is(input, textarea)")) el.disabled = !online;
  $("#email-soon").hidden = !!SALON.email;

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
  const slots = (d) => {
    const span = hoursOn(d);
    const list = [];
    if (span) for (let m = mins(span[0]); m < mins(span[1]); m += 15) {
      if (d.toDateString() !== now.toDateString() || m > time) list.push(pretty(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`));
    }
    return list;
  };

  // Wheel picker: roll the hour and the minutes up and down, like a phone alarm
  const ROW = 44; // matches the row height in style.css
  const wheel = (el, show, onPick) => {
    let items = [], at = 0;
    const pick = (n) => {
      at = n;
      [...el.children].forEach((row, k) => row.classList.toggle("on", k === n));
      el.setAttribute("aria-valuenow", n);
      el.setAttribute("aria-valuetext", items[n]);
    };
    const roll = (n) => el.scrollTo({ top: Math.max(0, Math.min(items.length - 1, n)) * ROW, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.addEventListener("scroll", () => {
      const n = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / ROW)));
      if (n === at) return;
      pick(n);
      onPick();
    });
    el.addEventListener("click", (e) => {
      const n = [...el.children].indexOf(e.target);
      if (n >= 0) roll(n);
    });
    el.addEventListener("keydown", (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      roll(Math.round(el.scrollTop / ROW) + step);
    });
    return {
      value: () => items[at],
      fill: (list, keep) => {
        if (list.join() === items.join() && !keep) return;
        items = list;
        el.replaceChildren(...list.map((t) => make("span", show(t))));
        el.setAttribute("aria-valuemin", 0);
        el.setAttribute("aria-valuemax", list.length - 1);
        pick(Math.max(0, list.indexOf(keep)));
        el.scrollTop = at * ROW;
      },
    };
  };
  let openTimes = []; // [hour, minutes] pairs for the picked day, like ["3 pm", "15"]
  const minutesFor = (h) => openTimes.filter(([hour]) => hour === h).map(([, m]) => m);
  const setTime = () => {
    const [n, half] = hour.value().split(" ");
    $("#time").value = `${n}${minute.value() === "00" ? "" : ":" + minute.value()} ${half}`;
    label();
  };
  const hour = wheel($("#hour"), (h) => h.split(" ")[0], () => {
    minute.fill(minutesFor(hour.value()), minute.value());
    setTime();
  });
  const minute = wheel($("#minute"), (m) => `:${m} ${hour.value().split(" ")[1]}`, setTime);
  const fillTimes = (date) => {
    $("#wheels").hidden = !date;
    $("#time-hint").hidden = !!date;
    if (!date) return ($("#time").value = "");
    const before = $("#time").value && [hour.value(), minute.value()];
    openTimes = slots(date).map((t) => {
      const [, n, m, half] = t.match(/^(\d+)(?::(\d+))? (\w+)$/);
      return [`${n} ${half}`, m || "00"];
    });
    const hours = [...new Set(openTimes.map(([h]) => h))];
    const start = before && hours.includes(before[0]) ? before[0] : hours[0];
    hour.fill(hours, start);
    minute.fill(minutesFor(start), before ? before[1] : "00");
    setTime();
  };

  // This month and the next six, one at a time. Past and closed days can't be picked.
  const MONTHS_AHEAD = 6;
  const months = [];
  for (let m = 0; m <= MONTHS_AHEAD; m++) {
    const first = new Date(now.getFullYear(), now.getMonth() + m, 1, 12);
    const grid = make("div", "");
    grid.className = "calendar";
    grid.dataset.month = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    for (const d of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) grid.append(make("b", d));
    for (let d = new Date(first); d.getMonth() === first.getMonth(); d.setDate(d.getDate() + 1)) {
      const date = new Date(d);
      const cell = chip("day", longDay(date), date.getDate(), longDay(date));
      if (date.getDate() === 1) cell.style.gridColumnStart = date.getDay() + 1;
      if (m === 0 && date.getDate() === now.getDate()) cell.classList.add("now");
      const input = cell.firstChild;
      input.disabled = (m === 0 && date.getDate() < now.getDate()) || !slots(date).length;
      input.addEventListener("change", () => fillTimes(date));
      grid.append(cell);
    }
    months.push(grid);
    $("#days").append(grid);
  }
  let showing = 0;
  const flipTo = (m) => {
    showing = m;
    months.forEach((grid, n) => (grid.hidden = n !== m));
    $("#month").textContent = months[m].dataset.month;
    $("#prev").disabled = m === 0;
    $("#next").disabled = m === months.length - 1;
  };
  $("#prev").addEventListener("click", () => flipTo(showing - 1));
  $("#next").addEventListener("click", () => flipTo(showing + 1));
  // On the last days of a month there may be nothing left to pick, so open on the next one
  const firstOpen = Math.max(0, months.findIndex((grid) => grid.querySelector("input:enabled")));
  flipTo(firstOpen);
  // Sending without a day: show the month the "pick a day" message will point at
  $("#send").addEventListener("click", () => { if (!$("[name=day]:checked")) flipTo(firstOpen); });
  const label = () => {
    const day = $("[name=day]:checked")?.value, at = $("#time").value;
    const when = day && at ? `${day} at ${at.replace(" ", "\u00a0")}` : "";
    $("#call-time").textContent = when ? `Call to book ${when}` : "Call to book";
    $("#send").textContent = when ? `Request ${when}` : "Send request";
  };
  $("#form").addEventListener("change", label);

  // One way to reach them is enough: a phone number or an email
  const reachable = () => $("#phone").setCustomValidity($("#phone").value.trim() || $("#email").value.trim() ? "" : "Please add a phone number or an email so we can reach you.");
  $("#form").addEventListener("input", reachable);
  reachable();
  $("#form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!online) return;
    if (!SALON.bookingLink) {
      const f = new FormData(e.target);
      const body = ["Name: " + f.get("name"), "Phone: " + (f.get("phone").trim() || "None given"), "Email: " + (f.get("email").trim() || "None given"), "Day: " + f.get("day"), "Time: " + f.get("time"), "Message: " + (f.get("message") || "None")].join("\r\n");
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
      fillTimes();
      label();
      reachable();
      $("#result").textContent = "Got it! We'll contact you to confirm. You're not booked until you hear from us.";
    } catch {
      $("#result").textContent = `We couldn't confirm that your request was sent. Please call us at ${SALON.phone}.`;
    }
    $("#send").disabled = false;
  });
}
