/* =====================================================================
   ONE CONFIG – edit everything here. The code below it needs no editing.
   ===================================================================== */
const CONFIG = {
  site: {
    url: "https://gocportfolio.github.io/CS2026/",          // must end with /
    shareText: "You are invited to the traditional marriage of I.B & GOGO on Tuesday, 29th December 2026."
  },
  couple: {
    heroBride: "I.B", heroGroom: "GOGO", seal: "CS",
    hashtag: "#29thDecember2026",
    tagline: "Two Families, One Love"                        // TO CONFIRM
  },
  bride: { title: "Miss", given: "CHIDINMA", surname: "Onyebuchukwu",
    parents: "Daughter of Mr Theophilus Onyebuchukwu & Mrs Ada Anthony Hart" },
  groom: { title: "Mr", given: "DAGOGO", surname: "Allaputa",
    parents: "Son of the Late Mr Sunny J.K. Allaputa & the Late Mrs Constance F.T. Jumbo" },
  event: {
    dateLong: "Tuesday, 29th December 2026", dayName: "Tuesday", dateMid: "29th December 2026",
    timeText: "10:00 AM", city: "Orlu, Imo State",
    startISO: "2026-12-29T10:00:00+01:00", durationHours: 5,
    calendarTitle: "Traditional Marriage of I.B & GOGO"
  },
  venue: {
    name: "Okoro Onyebuchukwu Compound", sub: "Traditional Marriage Ceremony",
    address: "Orlu L.G.A, Imo State, Nigeria",
    mapQuery: "Okoro Onyebuchukwu compound, Orlu, Imo State, Nigeria",   // TO CONFIRM: paste exact Google Maps address
    mapsUrl: "",                                                          // optional: paste a Google Maps share link to override
    cardLine: "Okoro Onyebuchukwu Compound, Orlu L.G.A, Imo State"
  },
  colours: [
    { name: "Cream", hex: "#F6ECDD" },
    { name: "Brown", hex: "#7A4A2B" },
    { name: "Peach", hex: "#F2C4A0" }
  ],
  toast: [
    "To love that found its way home,",
    "to two families joined as one,",
    "to promises made with joyful hearts,",
    "to laughter that fills every room,",
    "and to a future built on faith and grace,",
    "I.B & GOGO, may your love grow sweeter with every year. Cheers!"
  ],
  contact: {
    callNumber: "08103182979", callIntl: "2348103182979",
    whatsappNumber: "08078404329", whatsappIntl: "2348078404329",
    person: "DAGOGO, I.B"
  },
  gifts: {
    bank: "First Bank", name: "HART IBITAMUNO ONYEBUCHI", number: "3212367840",
    message: "Your presence is the greatest gift. If you would like to bless us further, you may send your gift to the account below. With love and gratitude."
  },
  faq: {
    parking: "Parking details will be shared by the family closer to the date. Please call our contact person if you need help.",
    accommodation: "Accommodation suggestions will be shared by the family closer to the date. Please call our contact person for help."
  },
  vendors: [
    ["Make-up Artist", "I.B Beauty Lounge"],
    ["Bride's Outfit Designer", "Love Morris"],
    ["Groom's Outfit Designer", "Pastor Mike"],
    ["Website Design", "G.O.C | Brand Strategist × AI"]
  ],
  creator: { whatsappIntl: "2348027134537", whatsappText: "+2348027134537" },
  gallery: [
    { src: "assets/gallery-1.webp", alt: "I.B and GOGO in a tender studio embrace" },
    { src: "assets/gallery-2.webp", alt: "I.B and GOGO in white, smiling together" },
    { src: "assets/gallery-3.webp", alt: "I.B in a purple beaded gown" },
    { src: "assets/gallery-4.webp", alt: "GOGO in a black embroidered tuxedo" },
    { src: "assets/gallery-5.webp", alt: "I.B in coral beads and orange gele" },
    { src: "assets/gallery-6.webp", alt: "I.B and GOGO in white, cheek to cheek" }
  ],
  story: { enabled: false },     // story section is not used on this site
  footer: { thanks: "Thank you for being part of our story. We cannot wait to celebrate with you." },
  music: { src: "assets/music.mp3", volume: 0.6 },
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbzMmxDvuQTRkcU5zCnqvPmAcszPRXBOgfaLYIViRZAx3PjJnrZ0LJURKgwIls4QkfllpQ/exec",
    maxGuests: 10
  }
};

/* =====================================================================
   App code (no need to edit below)
   ===================================================================== */

/* ---------- Minimal QR encoder (byte mode, ECC M, versions 1-5) ---------- */
const QR = (function () {
  const EXP = new Array(512), LOG = new Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
  function gen(n) { let g = [1]; for (let i = 0; i < n; i++) { const ng = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= mul(g[j], EXP[i]); } g = ng; } return g; }
  function rs(data, n) { const g = gen(n), r = new Array(n).fill(0); for (const d of data) { const f = d ^ r[0]; r.shift(); r.push(0); if (f) for (let i = 0; i < n; i++) r[i] ^= mul(g[i + 1], f); } return r; }
  const V = [null, { d: 16, e: 10, b: 1, a: [] }, { d: 28, e: 16, b: 1, a: [6, 18] }, { d: 44, e: 26, b: 1, a: [6, 22] }, { d: 64, e: 18, b: 2, a: [6, 26] }, { d: 86, e: 24, b: 2, a: [6, 30] }];
  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    let v = 1; while (v <= 5 && bytes.length + 2 > V[v].d) v++;
    if (v > 5) throw new Error("QR text too long");
    const { d, e, b, a } = V[v], size = 17 + 4 * v, bits = [];
    const push = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); push(bytes.length, 8); bytes.forEach(c => push(c, 8));
    push(0, Math.min(4, d * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
    for (let p = 0; cw.length < d; p++) cw.push(p % 2 ? 0x11 : 0xEC);
    const per = d / b, blocks = [], ecs = [];
    for (let i = 0; i < b; i++) { const blk = cw.slice(i * per, (i + 1) * per); blocks.push(blk); ecs.push(rs(blk, e)); }
    const out = [];
    for (let i = 0; i < per; i++) blocks.forEach(k => out.push(k[i]));
    for (let i = 0; i < e; i++) ecs.forEach(k => out.push(k[i]));
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (xx, yy, val) => { m[yy][xx] = val; fn[yy][xx] = true; };
    // timing
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    // finders
    const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const xx = cx + dx, yy = cy + dy; if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue; const dist = Math.max(Math.abs(dx), Math.abs(dy)); set(xx, yy, dist !== 2 && dist !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    // alignment
    if (a.length) { const c = a[1]; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(c + dx, c + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
    // reserve format areas
    const fmt = (mask) => {
      const dd = (0 << 3) | mask; let r = dd; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const bt = ((dd << 10) | r) ^ 0x5412, g = i => ((bt >>> i) & 1) !== 0;
      for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i));
      set(8, size - 8, true);
    };
    fmt(0);
    // data placement
    let idx = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const xx = right - j, up = ((right + 1) & 2) === 0, yy = up ? size - 1 - vert : vert;
        if (!fn[yy][xx] && idx < out.length * 8) { m[yy][xx] = ((out[idx >>> 3] >>> (7 - (idx & 7))) & 1) !== 0; idx++; }
      }
    }
    const maskFn = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
      (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0];
    const base = m.map(r => r.slice());
    function penalty() {
      let p = 0; const rows = m.map(r => r.map(c => (c ? "1" : "0")).join(""));
      const cols = []; for (let x2 = 0; x2 < size; x2++) cols.push(m.map(r => (r[x2] ? "1" : "0")).join(""));
      for (const s of rows.concat(cols)) {
        (s.match(/0{5,}|1{5,}/g) || []).forEach(t => (p += t.length - 2));
        p += 40 * (s.match(/(?=10111010000|00001011101)/g) || []).length;
      }
      for (let y = 0; y < size - 1; y++) for (let x2 = 0; x2 < size - 1; x2++) { const c = m[y][x2]; if (c === m[y][x2 + 1] && c === m[y + 1][x2] && c === m[y + 1][x2 + 1]) p += 3; }
      let dark = 0; m.forEach(r => r.forEach(c => c && dark++));
      p += Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
      return p;
    }
    let best = -1, bestP = Infinity;
    for (let k = 0; k < 8; k++) {
      for (let y = 0; y < size; y++) for (let x2 = 0; x2 < size; x2++) m[y][x2] = fn[y][x2] ? m[y][x2] : base[y][x2] !== maskFn[k](x2, y);
      fmt(k); const p = penalty(); if (p < bestP) { bestP = p; best = k; }
      for (let y = 0; y < size; y++) for (let x2 = 0; x2 < size; x2++) if (!fn[y][x2]) m[y][x2] = base[y][x2];
    }
    for (let y = 0; y < size; y++) for (let x2 = 0; x2 < size; x2++) if (!fn[y][x2]) m[y][x2] = base[y][x2] !== maskFn[best](x2, y);
    fmt(best);
    return { size, modules: m };
  }
  function draw(canvas, text, px) {
    const { size, modules } = encode(text), quiet = 4, s = px || 8, total = (size + quiet * 2) * s;
    canvas.width = canvas.height = total;
    const c = canvas.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, total, total); c.fillStyle = "#1a0f08";
    for (let y = 0; y < size; y++) for (let x2 = 0; x2 < size; x2++) if (modules[y][x2]) c.fillRect((x2 + quiet) * s, (y + quiet) * s, s, s);
    return canvas;
  }
  return { encode, draw };
})();

/* ---------- helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
const getPath = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);
const guestName = (params.get("guest") || "").trim().slice(0, 60);
const intlToLocal = n => n;
function showToast(msg) { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(showToast.t); showToast.t = setTimeout(() => t.classList.remove("show"), 2400); }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
const startDate = () => new Date(CONFIG.event.startISO);
const endDate = () => new Date(startDate().getTime() + CONFIG.event.durationHours * 3600e3);
const fmtUTC = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const mapsQ = () => encodeURIComponent(CONFIG.venue.mapQuery);

function newCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", b = new Uint8Array(8);
  (window.crypto || window.msCrypto).getRandomValues(b);
  const s = Array.from(b, v => A[v % A.length]).join("");
  return "CS26-" + s.slice(0, 4) + "-" + s.slice(4);
}
const passUrl = code => CONFIG.site.url + "checkin.html?c=" + encodeURIComponent(code);

/* ---------- boot ---------- */
window.CS = { CONFIG, QR, passUrl };

function initSite() {
  if (initSite.done) return; initSite.done = true;
  if (REDUCED) document.documentElement.classList.add("no-motion");
  $$("[data-cfg]").forEach(n => { const v = getPath(CONFIG, n.dataset.cfg); if (v != null) n.textContent = v; });
  if (guestName) {
    const g = $("#introGuest"); g.textContent = "Dear " + guestName; g.hidden = false;
    const c = $("#cardGuest"); c.textContent = "Dear " + guestName + ",";c.hidden = false;
    $("#rName").value = guestName;
  }
  buildSwatches(); buildVenue(); buildToast(); buildFaq(); buildVendors(); buildGallery(); buildContacts(); buildCalendar();
  initCountdown(); initRsvp(); initGifts(); initShare(); initSlider(); initMusicButton(); initReveal(); initLazyImages();
  initIntro();
}

/* ---------- builders ---------- */
function buildSwatches() {
  const ul = $("#swatches");
  CONFIG.colours.forEach(c => { const li = el("li", "", `<span class="dot" style="background:${esc(c.hex)}"></span>${esc(c.name)}`); ul.appendChild(li); });
}
function buildVenue() {
  const v = CONFIG.venue, wrap = $("#venues");
  const map = v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${mapsQ()}`;
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${mapsQ()}`;
  const c = el("div", "paper venue reveal", `<p class="eyebrow">Venue</p><h3>${esc(v.name)}</h3><p class="sub">${esc(v.sub)}</p><p class="addr">${esc(v.address)}</p>
    <div class="btn-row"><a class="btn btn-solid" target="_blank" rel="noopener" href="${map}">Open in Google Maps</a><a class="btn" target="_blank" rel="noopener" href="${dir}">Get directions</a></div>`);
  wrap.appendChild(c);
}
function buildToast() {
  const w = $("#toastLines");
  CONFIG.toast.forEach(t => w.appendChild(el("p", "reveal", esc(t))));
}
function buildVendors() {
  const ul = $("#vendorList");
  CONFIG.vendors.forEach(([r, n]) => ul.appendChild(el("li", "reveal", `<small>${esc(r)}</small><span>${esc(n)}</span>`)));
}
function buildGallery() {
  const grid = $("#galleryGrid"), items = CONFIG.gallery || [];
  if (!grid || !items.length) { const sec = $("#gallery"); if (sec) sec.hidden = true; return; }
  items.forEach((g, i) => {
    const b = el("button", "g-item", `<img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" decoding="async">`);
    b.type = "button"; b.setAttribute("aria-label", "View photo " + (i + 1) + " of " + items.length + ": " + g.alt);
    b.addEventListener("click", () => openLightbox(i, b));
    grid.appendChild(b);
  });
  const lb = $("#lightbox"), img = $("#lbImg"), count = $("#lbCount");
  let cur = 0, opener = null, x0 = null;
  const show = n => { cur = (n + items.length) % items.length; img.src = items[cur].src; img.alt = items[cur].alt; count.textContent = (cur + 1) + " / " + items.length; };
  function openLightbox(n, from) { opener = from; show(n); lb.hidden = false; document.documentElement.classList.add("lb-open"); $("#lbClose").focus(); }
  const close = () => { lb.hidden = true; document.documentElement.classList.remove("lb-open"); img.removeAttribute("src"); if (opener) opener.focus(); };
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", () => show(cur - 1));
  $("#lbNext").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(cur - 1);
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "Tab") { const f = $$("#lightbox button"); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
}
function buildContacts() {
  const c = CONFIG.contact;
  const name = guestName || "[your name]";
  $("#callRsvp").href = "tel:+" + c.callIntl;
  $("#waRsvp").href = "https://wa.me/" + c.whatsappIntl + "?text=" + encodeURIComponent(`Hello, I would like to RSVP for the traditional marriage of ${CONFIG.couple.heroBride} & ${CONFIG.couple.heroGroom} on ${CONFIG.event.dateMid}. My name is ${guestName || ""}`.trim());
}
function buildFaq() {
  const list = $("#faqList"), c = CONFIG.contact;
  const sw = CONFIG.colours.map(x => `<i style="background:${esc(x.hex)}" title="${esc(x.name)}"></i>`).join("");
  const names = CONFIG.colours.map(x => x.name.toLowerCase()).join(", ");
  const items = [
    ["Dress code", `<p>Please dress in our colours of the day: ${esc(names)}.</p><div class="mini-sw">${sw}</div>`],
    ["Parking", `<p>${esc(CONFIG.faq.parking)}</p>`],
    ["Accommodation", `<p>${esc(CONFIG.faq.accommodation)}</p>`],
    ["Who is our contact person?", `<p>${esc(c.person)}: <a href="tel:+${c.callIntl}">${esc(c.callNumber)}</a>${c.whatsappNumber !== c.callNumber ? ` &middot; WhatsApp <a target="_blank" rel="noopener" href="https://wa.me/${c.whatsappIntl}">${esc(c.whatsappNumber)}</a>` : ""}</p>`],
    ["Who created this beautiful wedding website?", `<p>This website was proudly designed by <strong>G.O.C | Brand Strategist × AI</strong>, where we create beautiful, personalized digital wedding experiences.</p><p>Planning your wedding? Let's create yours too!</p><p><a target="_blank" rel="noopener" href="https://wa.me/${CONFIG.creator.whatsappIntl}">Chat with us on WhatsApp (${esc(CONFIG.creator.whatsappText)})</a></p>`]
  ];
  items.forEach(([q, a], i) => {
    const it = el("div", "faq-item reveal");
    it.innerHTML = `<h3 style="margin:0"><button class="faq-q" type="button" id="fq${i}" aria-expanded="false" aria-controls="fa${i}">${esc(q)}</button></h3><div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div>${a}</div></div>`;
    list.appendChild(it);
  });
  list.addEventListener("click", e => {
    const b = e.target.closest(".faq-q"); if (!b) return;
    const open = b.getAttribute("aria-expanded") === "true";
    $$(".faq-q", list).forEach(x => { x.setAttribute("aria-expanded", "false"); $("#" + x.getAttribute("aria-controls")).style.height = "0px"; });
    if (!open) { b.setAttribute("aria-expanded", "true"); const p = $("#" + b.getAttribute("aria-controls")); p.style.height = p.firstElementChild.scrollHeight + "px"; }
  });
}

/* ---------- calendar ---------- */
function buildCalendar() {
  const e = CONFIG.event, v = CONFIG.venue;
  const details = `${e.calendarTitle}. ${CONFIG.couple.hashtag}`;
  const loc = v.mapQuery;
  $("#gcalBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.calendarTitle) +
    "&dates=" + fmtUTC(startDate()) + "/" + fmtUTC(endDate()) + "&details=" + encodeURIComponent(details) + "&location=" + encodeURIComponent(loc);
  $("#icsBtn").addEventListener("click", () => {
    const esc2 = s => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CS2026//Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      "UID:cs2026-" + fmtUTC(startDate()) + "@invitation", "DTSTAMP:" + fmtUTC(new Date()), "DTSTART:" + fmtUTC(startDate()), "DTEND:" + fmtUTC(endDate()),
      "SUMMARY:" + esc2(e.calendarTitle), "LOCATION:" + esc2(loc), "DESCRIPTION:" + esc2(details), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "IB-and-GOGO-Traditional-Wedding.ics"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  });
}

/* ---------- countdown ---------- */
function initCountdown() {
  const els = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") }, target = startDate().getTime();
  const put = (k, v) => { const n = String(v); if (els[k].textContent !== n) { els[k].textContent = n; if (!REDUCED && els[k].dataset.ready) { els[k].classList.remove("flip"); void els[k].offsetWidth; els[k].classList.add("flip"); } } };
  function tick() {
    let diff = target - Date.now();
    if (diff <= 0) { $("#cd").hidden = true; $("#married").hidden = false; return false; }
    put("d", Math.floor(diff / 864e5)); put("h", Math.floor(diff % 864e5 / 36e5)); put("m", Math.floor(diff % 36e5 / 6e4)); put("s", Math.floor(diff % 6e4 / 1e3));
    Object.values(els).forEach(e => e.dataset.ready = "1");
    return true;
  }
  if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }
}

/* ---------- hero slider ---------- */
function initSlider() {
  const slides = $$("#slider .slide"), dots = $("#sliderDots");
  slides.forEach((_, i) => dots.appendChild(el("i", i === 0 ? "on" : "")));
  let cur = 0, timer;
  const go = n => { slides[cur].classList.remove("active"); dots.children[cur].classList.remove("on"); cur = n % slides.length; slides[cur].classList.add("active"); dots.children[cur].classList.add("on"); };
  const start = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5600); };
  start();
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : start()));
}

/* ---------- lazy images / reveal ---------- */
function initLazyImages() {
  const load = img => { img.src = img.dataset.src; img.addEventListener("load", () => img.classList.add("loaded")); };
  const imgs = $$("img[data-src]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }), { rootMargin: "300px" });
    imgs.forEach(i => io.observe(i));
  } else imgs.forEach(load);
}
function initReveal() {
  const items = $$(".sec > *, .reveal, .footer > *");
  items.forEach(i => i.classList.add("reveal"));
  if (REDUCED || !("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  items.forEach(i => io.observe(i));
}

/* ---------- gifts / share ---------- */
function initGifts() {
  $("#copyBtn").addEventListener("click", async () => {
    const num = CONFIG.gifts.number;
    try { await navigator.clipboard.writeText(num); }
    catch (e) { const t = document.createElement("textarea"); t.value = num; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e2) {} t.remove(); }
    showToast("Account number copied");
  });
}
function initShare() {
  $("#shareBtn").addEventListener("click", () => {
    window.open("https://wa.me/?text=" + encodeURIComponent(CONFIG.site.shareText + " " + CONFIG.site.url), "_blank", "noopener");
  });
}

/* ---------- music ---------- */
let audio = null, muted = store.get("cs26_muted") === "1";
function initMusicButton() {
  const b = $("#muteBtn"); b.hidden = false;
  const paint = () => { b.setAttribute("aria-pressed", muted ? "true" : "false"); b.setAttribute("aria-label", muted ? "Unmute music" : "Mute music"); };
  paint();
  b.addEventListener("click", () => { muted = !muted; store.set("cs26_muted", muted ? "1" : "0"); paint(); if (audio) { if (muted) audio.pause(); else playMusic(); } });
}
function playMusic() {
  if (muted) return;
  if (!audio) { audio = new Audio(CONFIG.music.src); audio.loop = true; audio.preload = "auto"; audio.volume = 0; }
  const p = audio.play(); if (p && p.catch) p.catch(() => {});
  clearInterval(playMusic.f);
  playMusic.f = setInterval(() => { if (audio.volume < CONFIG.music.volume - 0.03) audio.volume = Math.min(1, audio.volume + 0.04); else { audio.volume = CONFIG.music.volume; clearInterval(playMusic.f); } }, 120);
}

/* ---------- envelope intro ---------- */
function initIntro() {
  const intro = $("#intro"), main = $("#main"), seal = $("#sealBtn"), env = $("#env"), card = $("#envCard"), flap = $("#envFlap"), roses = $("#envRoses");
  let opened = false, finished = false;
  const noIntro = params.has("nointro");
  main.setAttribute("inert", "");
  const finish = (instant) => {
    if (finished) return; finished = true;
    main.removeAttribute("inert");
    document.documentElement.classList.remove("intro-lock"); document.body.classList.remove("intro-lock");
    const done = () => { intro.remove(); $$(".fly").forEach(f => f.remove()); main.focus({ preventScroll: true }); window.scrollTo(0, 0); };
    if (instant) done(); else intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: REDUCED ? 350 : 650, fill: "forwards", easing: "ease" }).finished.then(done).catch(done);
  };
  if (noIntro) { finish(true); return; }
  seal.focus({ preventScroll: true });

  $("#skipBtn").addEventListener("click", () => { if (!opened) { opened = true; playMusic(); } finish(false); });

  async function open() {
    if (opened) return; opened = true;
    playMusic();
    $("#introHint").style.opacity = 0; $("#skipBtn").style.visibility = "hidden";
    if (REDUCED) { await wait(100); finish(false); return; }
    seal.style.animation = "none";
    const L = $(".seal-half.l", seal), R = $(".seal-half.r", seal);
    const base = "translate(-50%,-50%)";
    await seal.animate([{ transform: base + " scale(1)" }, { transform: base + " scale(.88)" }], { duration: 160, fill: "forwards" }).finished;
    seal.style.transform = base + " scale(.88)";
    // crack
    L.animate([{ transform: "none", opacity: 1 }, { transform: "translate(-22px,10px) rotate(-18deg)", opacity: 0 }], { duration: 560, fill: "forwards", easing: "ease-out" });
    R.animate([{ transform: "none", opacity: 1 }, { transform: "translate(22px,12px) rotate(16deg)", opacity: 0 }], { duration: 560, fill: "forwards", easing: "ease-out" });
    $(".seal-ribbons", seal).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    sparkle($("#sparkles"));
    roses.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
    await wait(330);
    // flap
    flap.animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(180deg)" }], { duration: 700, fill: "forwards", easing: "cubic-bezier(.5,0,.3,1)" });
    setTimeout(() => (flap.style.zIndex = 1), 330);
    await wait(650);
    // card slides up
    const slide = card.animate([{ transform: "translateY(0)" }, { transform: "translateY(-62%)" }], { duration: 780, fill: "forwards", easing: "cubic-bezier(.3,.7,.2,1)" });
    card.style.zIndex = 5;
    await slide.finished;
    // fly to screen
    const r = card.getBoundingClientRect(), fly = el("div", "fly"); const im = new Image(); im.src = card.querySelector("img").src; im.alt = ""; fly.appendChild(im);
    Object.assign(fly.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(fly); card.style.visibility = "hidden";
    const s = Math.min(innerWidth * 0.94 / r.width, innerHeight * 0.8 / r.height);
    const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
    env.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(60vh)", opacity: 0 }], { duration: 760, fill: "forwards", easing: "ease-in" });
    $$(".intro-top,.intro-names,.intro-guest", intro).forEach(n => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }));
    const fa = fly.animate([{ transform: "none" }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 900, fill: "forwards", easing: "cubic-bezier(.6,0,.25,1)" });
    await fa.finished;
    // cross-fade into page
    main.removeAttribute("inert"); finished = true;
    document.documentElement.classList.remove("intro-lock"); document.body.classList.remove("intro-lock");
    intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: "forwards" });
    const ff = fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: "forwards" });
    await ff.finished;
    intro.remove(); fly.remove(); main.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  seal.addEventListener("click", open);
}
function sparkle(box) {
  for (let i = 0; i < 22; i++) {
    const s = el("i", "spark"), a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
    box.appendChild(s);
    s.animate([{ transform: "translate(-50%,-50%) scale(.4)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(${0.8 + Math.random()})`, opacity: 0 }],
      { duration: 700 + Math.random() * 400, easing: "ease-out", fill: "forwards" }).finished.then(() => s.remove());
  }
}

/* ---------- RSVP + QR pass ---------- */
function initRsvp() {
  const form = $("#rsvpForm"), sel = $("#rGuests");
  for (let i = 1; i <= CONFIG.rsvp.maxGuests; i++) sel.appendChild(new Option(i === 1 ? "1 (just me)" : String(i), i));
  const attRadios = $$('input[name="attending"]', form);
  attRadios.forEach(r => r.addEventListener("change", () => { $("#guestsField").hidden = r.value === "no" && r.checked; }));
  const saved = store.get("cs26_pass");
  if (saved) { try { const p = JSON.parse(saved); if (p && p.code) { $("#savedPass").hidden = false; $("#savedPassBtn").addEventListener("click", () => showDone(p)); } } catch (e) {} }

  const setErr = (id, field, msg) => { $("#" + id).textContent = msg; if (field) { if (msg) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); } };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = form.elements, name = f.name.value.trim(), phone = f.phone.value.trim(), att = (form.querySelector('input[name="attending"]:checked') || {}).value;
    let first = null;
    const bad = (el2, id, msg) => { setErr(id, el2, msg); if (!first) first = el2; };
    setErr("rNameErr", f.name, ""); setErr("rPhoneErr", f.phone, ""); setErr("rAttErr", null, ""); setErr("rGuestsErr", f.guests, "");
    if (name.length < 2) bad(f.name, "rNameErr", "Please enter your full name.");
    if (phone.replace(/\D/g, "").length < 7) bad(f.phone, "rPhoneErr", "Please enter a valid phone number.");
    if (!att) bad(attRadios[0], "rAttErr", "Please choose whether you will attend.");
    const guests = att === "no" ? 0 : parseInt(f.guests.value, 10);
    if (att === "yes" && !(guests >= 1 && guests <= CONFIG.rsvp.maxGuests)) bad(f.guests, "rGuestsErr", "Please choose the number of guests.");
    if (first) { first.focus(); return; }
    if (f.website.value) { showDone({ name, attending: att, guests, code: "" }); return; }   // honeypot: pretend success
    const data = { name, phone, attending: att, guests, message: f.message.value.trim().slice(0, 500), code: att === "yes" ? newCode() : "", invitedAs: guestName, site: "CS2026", submittedAt: new Date().toISOString() };
    const btn = $("#rSubmit"), note = $("#rNote");
    if (!CONFIG.rsvp.endpoint) { note.textContent = "Online RSVP is not available yet. Please use the WhatsApp or Call buttons below."; return; }
    btn.disabled = true; btn.textContent = "Sending…"; note.textContent = "";
    try {
      await fetch(CONFIG.rsvp.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
      if (att === "yes") store.set("cs26_pass", JSON.stringify(data));
      showDone(data);
    } catch (err) {
      note.textContent = "We could not send your RSVP. Please check your connection and try again, or use the WhatsApp / Call buttons below.";
    } finally { btn.disabled = false; btn.textContent = "Send RSVP"; }
  });

  function showDone(d) {
    form.hidden = true; $("#rsvpDone").hidden = false; $("#savedPass").hidden = true;
    const yes = d.attending !== "no";
    $("#doneTitle").textContent = yes ? "Thank you, " + d.name.split(" ")[0] + "!" : "We will miss you";
    $("#doneText").textContent = yes ? "Your RSVP has been received. We cannot wait to celebrate with you." : "Thank you for letting us know. You will be in our hearts on our special day.";
    if (yes && d.code) {
      $("#pass").hidden = false;
      QR.draw($("#qrCanvas"), passUrl(d.code), 8);
      $("#passCode").textContent = d.code;
      $("#passInfo").textContent = d.name + " · " + d.guests + (d.guests > 1 ? " guests" : " guest");
      $("#passDl").onclick = () => downloadPass(d);
    } else $("#pass").hidden = true;
    $("#rsvpDone").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
  }
}
function downloadPass(d) {
  const W = 720, H = 1100, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  g.fillStyle = "#3E2415"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#FBF4E8"; g.fillRect(30, 30, W - 60, H - 60); g.strokeStyle = "#C8A04A"; g.lineWidth = 3; g.strokeRect(46, 46, W - 92, H - 92);
  g.textAlign = "center"; g.fillStyle = "#7D5818";
  g.font = "600 22px Montserrat, system-ui, sans-serif"; g.fillText("ENTRY PASS", W / 2, 120);
  g.font = "italic 600 84px 'Cormorant Garamond', Georgia, serif"; g.fillStyle = "#3A2416"; g.fillText(CONFIG.couple.heroBride + " & " + CONFIG.couple.heroGroom, W / 2, 230);
  g.font = "600 26px Cinzel, Georgia, serif"; g.fillStyle = "#7D5818"; g.fillText(CONFIG.event.dateMid.toUpperCase(), W / 2, 290);
  g.font = "italic 26px 'Cormorant Garamond', Georgia, serif"; g.fillStyle = "#3A2416"; g.fillText(CONFIG.event.timeText + " · " + CONFIG.venue.name, W / 2, 330);
  const qc = document.createElement("canvas"); QR.draw(qc, passUrl(d.code), 10);
  g.drawImage(qc, W / 2 - 250, 370, 500, 500);
  g.font = "600 34px Montserrat, system-ui, sans-serif"; g.fillStyle = "#3A2416"; g.fillText(d.code, W / 2, 925);
  g.font = "italic 30px 'Cormorant Garamond', Georgia, serif"; g.fillText(d.name + " · " + d.guests + (d.guests > 1 ? " guests" : " guest"), W / 2, 975);
  g.font = "20px Montserrat, system-ui, sans-serif"; g.fillStyle = "#7D5818"; g.fillText("Please show this at the entrance", W / 2, 1030);
  c.toBlob(b => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = "Entry-Pass-" + d.code + ".png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500); }, "image/png");
}

/* ---------- start (must stay last) ---------- */
if (document.body.dataset.page === "home") {
  document.addEventListener("DOMContentLoaded", initSite);
  if (document.readyState !== "loading") initSite();
}
