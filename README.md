# Dr. Khanna’s Dental Worlld — website

A single-page, mobile-first website for **Dr. Khanna’s Dental Worlld**, a family dental clinic on the ground floor of 2104, Sector 35C, in front of the Inner Market, Chandigarh.

- **Live site:** <https://krishanaxd.github.io/dr-khannas-dental-worlld/>
- **Repository:** <https://github.com/krishanaXD/dr-khannas-dental-worlld> (branch `main`, served by GitHub Pages)

Static HTML, CSS and vanilla JavaScript — no build step, no frameworks, no cookies, no analytics and no third-party requests at runtime. Fonts, images and icons are all served from this repository.

---

## Please confirm before treating this as the clinic’s official site

Everything that is a **fact about the clinic** was taken from the clinic’s public Google Business Profile listing (read on **29 December 2026**). Everything else is draft copy written for this site. Specifically:

1. **Treatment list — needs clinic confirmation.** The Google listing does not publish a services or price list. The seven treatments shown (check-ups & cleanings, dental implants, gum care & periodontics, root canal treatment, smile design & whitening, braces & aligners, kids’ dentistry) were drafted from the listing’s categories, the Google reviews and standard family-dentistry practice. The clinic should confirm which treatments it actually offers and the wording used to describe them. No prices are shown anywhere on the site.
2. **Photographs are stock illustrations, not the clinic.** Every photo is a free Pexels photo (credited below). None of them shows the actual clinic, its doctors or its patients. Swap them for real clinic photos (with permission from anyone recognisable) before the site is promoted as official.
3. **Hero, story, FAQ and treatment copy are drafts.** The “since 1960 / three generations / personal touch / modern equipment” themes come from the clinic’s own Google description; the exact wording is this site’s. The FAQ answers are general guidance, not medical advice or guarantees. The clinic should read and approve the text.
4. **Reviews are real and verbatim.** The five quotes in the Reviews section and the large pull-quote are five public Google reviews of the clinic (Sukhjinder Singh, Abhijeet Singh, Saksham Saini, Gagan Saini, Anuharsh Singh), reproduced as written. The **4.9 rating from 919 Google reviews** is the listing’s figure on 29 December 2026 — re-check it if the site is updated much later. No star rating was added to the structured data (JSON-LD), since Google does not allow self-serving review markup copied from another platform.
5. **The booking form does not send or store anything.** It validates in the browser and then opens WhatsApp with a prefilled message for the visitor to send (see below).

---

## Clinic details used on the site

| Detail | Value on the site | Source |
|---|---|---|
| Name | Dr. Khanna’s Dental Worlld (two L’s in “Worlld”, curly apostrophe) | Google listing |
| Address | Ground Floor, 2104, Sector 35C, in front of Inner Market, Chandigarh 160022 | Google listing |
| Phone | +91 98880 22104 (`tel:+919888022104`) | Google listing |
| WhatsApp | +91 98880 22104 (`wa.me/919888022104`, confirmed registered) | Number from listing |
| Hours | Every day (Mon–Sun), 9 AM – 9 PM, Asia/Kolkata | Google listing |
| Rating | 4.9 ★ from 919 Google reviews | Google listing, 29 Dec 2026 |
| Accessibility | Wheelchair-accessible car park, entrance, seating and toilet | Google listing attributes |
| Inclusivity | LGBTQ+ friendly | Google listing attributes |
| History | Family of doctors serving the Tricity since 1960; third generation in charge; modern equipment; personal touch | Google listing description |
| Map / reviews links | Google Maps place ID `ChIJX9ZCXLbtDzkRLLzpob0D158` | Google listing |

The listing published **no** website, email address, social media account, price list or online booking system, so none were invented. The clinic is open all seven days; the “Open now / Closed now” pill on the site is calculated in the visitor’s browser from IST, 9 AM–9 PM.

---

## What’s on the page

| Section | What it does |
|---|---|
| Skip link + header | Hide-on-scroll header, scroll progress bar, active-section highlighting, click-to-call, “Book a visit” button |
| Hero (`#home`) | Headline, 4.9 ★ / 919 Google reviews trust pill, live open status, booking and call buttons, stock hero photo |
| Ticker ribbon | Scroll-linked marquee of the seven treatments |
| Story (`#story`) | Three generations since 1960, pull-quote, animated counters (1960 / 3rd / 4.9 / 919), clinic highlights |
| Treatments (`#treatments`) | Seven-item accordion with a sticky image preview on desktop; on tablet/mobile each item expands with its own image and an “Ask about this” button that jumps to the booking form with that treatment preselected. Arrow keys move between treatments. |
| Quote break | A full-width dark pull-quote from one of the Google reviews |
| Reviews (`#reviews`) | Rating summary, link to all Google reviews, swipeable/scrollable carousel of the five reviews with prev/next buttons, keyboard arrows, progress bar and “Read more” on long quotes |
| FAQ (`#faq`) | Five common questions (location, timings, appointments, wheelchair access, children) in an accessible accordion |
| Visit us (`#visit`) | Phone, WhatsApp, address, live open status, map link, booking form |
| Footer + mobile bar | Sitemap, contact details, hours, large outline wordmark; on phones a fixed Call / Book a visit bar appears at the bottom |

Accessibility and motion: semantic landmarks and headings, visible focus styles, a focus-trapped mobile menu that closes on Escape or link click, `inert` collapsed accordion panels, a first-focusable skip link, and a full `prefers-reduced-motion` mode that turns off reveals, marquee, orbit animation and smooth scrolling.

---

## Booking form and WhatsApp handoff

There is no backend. On submit the form:

1. Validates name, a 10-digit Indian mobile number starting 6–9 (auto-formatted as `98880 22104`) and a chosen treatment; errors are announced inline and focus moves to the first invalid field.
2. Builds a plain-text message such as:

   ```text
   Hello Dr. Khanna’s Dental Worlld 👋

   I’d like to request an appointment.

   Name: Simran Kaur
   Mobile: +91 9888022104
   For: Dental implants
   Preferred day: Tomorrow
   Preferred time: Evening (4 – 9 PM)
   Note: Sensitivity in lower left molar.

   Sent from your website.
   ```

   (the Note line is omitted if empty) and opens `https://wa.me/919888022104?text=…` in a new tab.
3. Swaps the form for a success panel showing the visitor’s name, treatment and preferred slot, with **Open WhatsApp** (same link), **Call the clinic** and **Edit details** buttons. “Edit details” returns to the form with every answer still filled in.

Nothing is stored, emailed or sent anywhere by the site itself — the visitor decides whether to press send in WhatsApp. If the clinic later wants real form submissions, point the form at a form service or the clinic’s own endpoint.

---

## Photos and credits

All photos are from [Pexels](https://www.pexels.com) and used under the [Pexels license](https://www.pexels.com/license/) (free to use, no attribution required — credited here as good practice). They were resized and compressed for the web.

| File | Pexels photo ID | Shows |
|---|---|---|
| `assets/img/hero-smile.jpg` | 18392646 | Close-up of a woman with a bright smile (hero) |
| `assets/img/og-cover.jpg` | 18392646 | 1200×630 crop of the hero photo for social sharing |
| `assets/img/quote-bg.jpg` | 18605685 | Dentist treating a patient under an examination light (darkened backdrop for the quote break) |
| `assets/img/story-consult.jpg` | 6812526 | Dentist explaining a treatment plan to a patient |
| `assets/img/story-kids.jpg` | 12917374 | A child sharing a high-five with a dentist |
| `assets/img/clinic.jpg` | 12427081 | A bright, modern dental treatment room |
| `assets/img/svc-checkups.jpg` | 3845810 | Dentist chatting with a relaxed patient in the chair |
| `assets/img/svc-gum.jpg` | 20553950 | Two dentists treating a patient |
| `assets/img/svc-rootcanal.jpg` | 6502628 | Dentist focused on treating a patient under the examination light |
| `assets/img/svc-smile.jpg` | 5355702 | Patient smiling from the dental chair |

`clinic.jpg` is used for the story section and the “Dental implants” preview; `story-consult.jpg` and `story-kids.jpg` are shared with the “Braces & aligners” and “Kids’ dentistry” previews.

---

## Fonts and licenses

| Family | Files | License |
|---|---|---|
| Fraunces (display serif, variable) | `assets/fonts/Fraunces-normal.woff2`, `Fraunces-italic.woff2` | SIL Open Font License 1.1 — `assets/fonts/OFL-Fraunces.txt` |
| Manrope (body, variable) | `assets/fonts/Manrope.woff2` | SIL Open Font License 1.1 — `assets/fonts/OFL-Manrope.txt` |

No Google Fonts request is made at runtime; the three files are self-hosted and preloaded.

---

## Files

```text
index.html                    the whole site: markup, SVG icon sprite, JSON-LD
404.html                      branded “page not found” page (GitHub Pages)
robots.txt, sitemap.xml       basic crawler files
.nojekyll                     tells GitHub Pages to serve the files as-is
assets/css/styles.css         design tokens, sections, responsive rules, reduced motion
assets/js/main.js             all interactions and the booking flow (no dependencies)
assets/fonts/                 three woff2 files + OFL license texts
assets/img/                   ten photos (see credits)
assets/favicon.svg            brand favicon
README.md                     this file
```

Total weight: about 2.3 MB including images and fonts (≈ 1.7 MB zipped).

---

## Run it locally

Just open `index.html` in a browser, or serve the folder:

```powershell
cd C:\Users\krish\dr-khannas-dental-worlld
python -m http.server 8765 --bind 127.0.0.1
# http://127.0.0.1:8765/index.html
```

---

## Editing quick reference

| To change | Edit |
|---|---|
| Phone number | `index.html`: search `+91 98880 22104` (display text) and `tel:+919888022104` (links) |
| WhatsApp handoff | `assets/js/main.js`: `WHATSAPP_NUMBER` (in the booking section); `index.html`: the `wa.me/919888022104` links in the footer and success panel |
| Hours / open status | `index.html`: hero, contact list, footer and the JSON-LD `openingHoursSpecification`; `assets/js/main.js`: `updateOpenStatus()` (the `9 * 60` / `21 * 60` limits and the “until 9 PM” / “opens at 9 AM” strings). The status is always computed in IST regardless of the visitor’s timezone. |
| Address / map link | `index.html`: `#visit` contact list, footer, JSON-LD, and the Google Maps URLs (keep place ID `ChIJX9ZCXLbtDzkRLLzpob0D158`) |
| Treatments | `index.html`: the seven `.service` blocks inside `#treatments` (each has desktop list content, a mobile image, and an “Ask about this” button) plus the matching `<option>`s in `#service` |
| Reviews | `index.html`: five `.review-card` blocks in `#reviews`; the rating figures appear in the hero, story stats, reviews header and JSON-LD-independent copy. The counter animation’s end values live in `data-count` attributes. |
| Photos | Replace the files in `assets/img/` (keep the same names), or update `src`, `width`, `height` and `alt` in `index.html`. Keep images roughly at the current aspect ratios. |
| Social preview / canonical URL | `index.html` `<head>`: `canonical`, `og:url`, `og:image`, `twitter:image`, and `"url"` / `"image"` in the JSON-LD — all use `https://krishanaxd.github.io/dr-khannas-dental-worlld/`. If you attach a custom domain, update these, `robots.txt`, `sitemap.xml` and the absolute paths in `404.html`, and add a `CNAME` file. |

---

## Updating the live site

The site is served by GitHub Pages from the `main` branch of <https://github.com/krishanaXD/dr-khannas-dental-worlld> (repository root, no build step).

```powershell
cd C:\Users\krish\dr-khannas-dental-worlld
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages republishes within about a minute; the deploy status is shown under the repository’s **Actions / Pages** settings. Authentication for `git push` is already stored on this PC in Git Credential Manager for the GitHub account `krishanaXD`.

**Custom domain:** the repo has no custom domain yet. If the clinic buys one (for example `drkhannasdentalworlld.in`), add it in the repository’s **Settings → Pages → Custom domain**, create the DNS records GitHub shows, tick “Enforce HTTPS”, and update the absolute URLs listed in the table above.

<!-- QA -->
