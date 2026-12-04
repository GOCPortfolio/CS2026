# I.B & GOGO – Traditional Marriage Invitation (29 December 2026)

Live address (GitHub Pages): https://gocportfolio.github.io/CS2026/

## 1. File map
- `index.html` – the invitation page. `styles.css` – design and colours (top of file). `script.js` – the CONFIG block (all text/settings) + the code.
- `checkin.html` + `checkin.js` – staff page for checking guests in on the day.
- `google-apps-script.gs` – paste into your Google Sheet (RSVPs + QR verification).
- `assets/` – photos (`hero-1..4.webp`, `envelope-card.webp`, `footer.webp`), flowers (`roses.webp`, `rings.webp`), `music.mp3`, `og-image-2.jpg` (link preview), icons.

## 2. Edit the wording
Open `script.js`. Everything is inside `const CONFIG = { ... }` at the top. Lines marked `TO CONFIRM` need your decision:
- `couple.tagline` (currently "Two Families, One Love").
- `venue.mapQuery` – paste the exact address as Google Maps shows it so the pin lands correctly; or paste a Google Maps share link into `venue.mapsUrl`.
- `faq.parking`, `faq.accommodation` (currently "details will be shared closer to the date").
- Seal letters (`couple.seal`, currently CS), colours (`colours`), colours of the page (top of `styles.css`).
- Story section is switched off (no story was supplied) and there is no gallery or reception.

## 2b. Envelope colours and cultural items
- Envelope colours are the three `--env-*` lines at the top of `styles.css` (brown now; green version is written in the comment next to them).
- Cultural items are in `assets/` (`gourd.webp`, `drums.webp`, `djembe.webp`, `beaded.webp`). They appear on the invitation card corners and in the "Rooted in Our Heritage" section. Use only photos you have the right to use.

## 3. Photos
- Hero slider: `assets/hero-1.webp` to `hero-4.webp` (4:5 portrait, about 900px wide). Replace a file with the same name to change it.
- Photo that slides out of the envelope: `assets/envelope-card.webp` (6:7 crop, about 820px).
- Footer arch photo: `assets/footer.webp`.

## 4. RSVP + unique QR pass (Google Sheet)
1. Create a Google Sheet. Click Extensions > Apps Script.
2. Delete the sample code, paste all of `google-apps-script.gs`.
3. **Change `CHECKIN_KEY`** (line 9) to your own secret word. Give it only to the door staff.
4. Deploy > New deployment > type "Web app" > Execute as: Me > Who has access: Anyone > Deploy. Authorise.
5. Copy the Web app URL into `rsvp.endpoint` in `script.js` (already filled with the URL you sent, but **you must redeploy a New version** – Deploy > Manage deployments > pencil > Version: New version – so the QR check-in code is live).
6. Test: submit a real RSVP on the site, a row appears in the "RSVPs" tab with a code like `CS26-ABCD-EFGH`.

How the QR works: when a guest accepts, the site creates a unique code, saves it in the sheet and shows a QR code (plus a "Download my pass" PNG). The QR opens `checkin.html?c=CODE` on your site.

### On the day
- Staff open `https://gocportfolio.github.io/CS2026/checkin.html` (bookmark it), type the staff passcode once, then either scan the guest's QR with the phone's normal Camera app (it opens the page with the code filled in) or tap "Scan with camera" (Chrome/Android), or type the code.
- The page shows VALID (name + number of guests) > tap "Admit guests". The sheet's "Checked in" column is stamped. A second scan shows "Already checked in".
- Declines get no QR.

## 5. Link preview (WhatsApp / Facebook)
Preview image: `assets/og-image-2.jpg`. The 4 places that hold the web address: `<link rel=canonical>`, `og:url`, `og:image`, `twitter:image` in `index.html`, plus `site.url` in `script.js` (used for QR links). If the address ever changes, update all of them.
Cache busting: rename the image (e.g. `og-image-3.jpg`, update the two image lines) or share the link with `?v=2`, then use the Facebook Sharing Debugger > "Scrape Again".

## 6. Music
`assets/music.mp3` is the song you supplied, compressed (mono, 48 kbps, about 1.5MB). Use only music you are licensed to use. To recompress another file:
`ffmpeg -i song.m4a -ac 1 -ar 32000 -b:a 48k assets/music.mp3`
Music starts when the guest taps the seal (browsers need a tap). The speaker button top-right mutes it.

## 7. Hosting
- GitHub Pages: upload everything in this folder to the repository (https://github.com/GOCPortfolio/CS2026), then Settings > Pages > Branch: main, folder: / (root).
- Netlify: drag the folder onto app.netlify.com/drop. Vercel: import the repo.
- Custom domain: add the domain in the host's settings, then DNS A records (GitHub Pages: 185.199.108.153 / .109 / .110 / .111) and a CNAME for `www`. Afterwards update the web address in the 5 places above.

## 8. Personal guest links
`https://gocportfolio.github.io/CS2026/?guest=Mr%20and%20Mrs%20Obi` greets "Dear Mr and Mrs Obi" and pre-fills the RSVP name (space = `%20`, & = `%26`). Add `?nointro` to skip the envelope (testing).

## 9. Before sending to guests
Fill/confirm the TO CONFIRM items, redeploy the Apps Script, test one real RSVP + one check-in, open the link on a real iPhone (Safari) and Android (Chrome), test the WhatsApp preview in a fresh chat.
