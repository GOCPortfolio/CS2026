(function () {
  const { CONFIG } = window.CS, $ = s => document.querySelector(s);
  const keyEl = $("#key"), codeEl = $("#code"), res = $("#result");
  try { keyEl.value = localStorage.getItem("cs26_staffkey") || ""; } catch (e) {}
  const q = new URLSearchParams(location.search).get("c"); if (q) codeEl.value = q.toUpperCase();
  const show = (cls, title, text, extra) => { res.innerHTML = ""; const d = document.createElement("div"); d.className = "res " + cls; const b = document.createElement("b"); b.textContent = title; d.appendChild(b); d.appendChild(document.createTextNode(text || "")); if (extra) d.appendChild(extra); res.appendChild(d); };
  async function call(mark) {
    const code = codeEl.value.trim().toUpperCase(), key = keyEl.value.trim();
    if (!key || !code) { show("warn", "Missing info", "Enter the staff passcode and the pass code."); return; }
    try { localStorage.setItem("cs26_staffkey", key); } catch (e) {}
    show("warn", "Checking…", "");
    try {
      const u = CONFIG.rsvp.endpoint + "?action=verify&code=" + encodeURIComponent(code) + "&key=" + encodeURIComponent(key) + (mark ? "&mark=1" : "");
      const r = await (await fetch(u)).json(), who = `${r.name} · ${r.guests} guest${r.guests == 1 ? "" : "s"}`;
      if (r.status === "badkey") show("bad", "Wrong passcode", "");
      else if (r.status === "notfound") show("bad", "Not found", "This code is not on the guest list.");
      else if (r.status === "already") show("warn", "Already checked in", `${who} — at ${r.checkedIn}`);
      else if (r.status === "admitted") show("ok", "Welcome! ✔", `${who} — admitted`);
      else { const btn = document.createElement("button"); btn.className = "btn btn-solid"; btn.style.marginTop = "14px"; btn.textContent = "Admit guests"; btn.onclick = () => call(true); show("ok", "Valid pass", who, document.createElement("br")); res.firstChild.appendChild(btn); }
    } catch (e) { show("bad", "Could not reach the server", "Check the internet connection and try again."); }
  }
  $("#verify").onclick = () => call(false);
  if (q && keyEl.value) call(false);
  // camera scan (Chrome / Android). On iPhone, use the normal Camera app: it opens this page with the code filled in.
  $("#scan").onclick = async () => {
    if (!("BarcodeDetector" in window)) { show("warn", "Camera scan not supported", "Use your phone's Camera app to scan the QR, or type the code."); return; }
    const v = $("#video"); v.hidden = false;
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }); v.srcObject = stream; await v.play();
    const det = new BarcodeDetector({ formats: ["qr_code"] });
    const loop = async () => {
      try { const f = await det.detect(v); if (f.length) { const raw = f[0].rawValue; const m = raw.match(/[?&]c=([^&]+)/); codeEl.value = (m ? decodeURIComponent(m[1]) : raw).toUpperCase(); stream.getTracks().forEach(t => t.stop()); v.hidden = true; call(false); return; } } catch (e) {}
      requestAnimationFrame(loop);
    };
    loop();
  };
})();
