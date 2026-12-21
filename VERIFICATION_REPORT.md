# Portfolio update — verification report

Date: 18 December 2026

## Source and scope

- Baseline: supplied `aditya-portfolio.zip` plus inspection of the existing publicly accessible live portfolio.
- Original 12 image and PDF assets confirmed byte-identical against the uploaded ZIP.
- Existing live domain and GitHub repository were not changed.
- No ratings, fabricated appreciation counts, or a new database were introduced.

## Fixes

| Area | Change |
|---|---|
| Contact | Replaced Gmail popup with asynchronous Formspree workflow; trim/length/email validation, hidden honeypot, duplicate submit guard, pending/success/failure states, explicit email-client fallback; preserve fields on failure. |
| Mobile spacing | Removed forced viewport-height sections, compacted section/card spacing, responsive hero height and role layout, constrained contact inputs, responsive navigation and smaller technology badge gaps. |
| Reveal animations | Important text no longer depends on becoming visible through scroll; footer brand always visible. |
| Hero CTA | `#projects` corrected to existing `#experience` section. |
| CV | Corrected both desktop and mobile download references to actual PDF. |
| Slideshow | Stable image aspect ratio; all images shown without cropping; manual arrows, dots, keyboard, pause/resume, reduced-motion support. |
| Email links | Cross-client mailto links instead of Gmail-only compose for Hire Me/Email Me. |
| Favicon | Created an AS favicon corresponding to the portfolio branding; fixed missing favicon resource. |
| Security | Updated vulnerable Vite dependency to 8.4.4; refreshed dependency lockfile with official npm registry URLs. No real environment files or secrets committed. |

## Verification results

| Check | Result |
|---|---|
| npm ci (original clean dependency installation with normalized registry) | PASS |
| npm test | PASS — 4 tests (validation/config; correct outgoing payload and accepted response; rate-limit/rejected/offline paths) |
| npm run lint | PASS |
| npm run build | PASS — Vite 8.4.4 |
| npm audit | PASS — 0 known vulnerabilities at check time after dependency update |
| 320 × 568 portrait | PASS — no horizontal overflow; valid targets and actual PDF |
| 390 × 844 portrait | PASS — no horizontal overflow; visual review of full page |
| 844 × 390 landscape | PASS — no horizontal overflow; valid targets and actual PDF |
| 768 × 1024 tablet | PASS — no horizontal overflow |
| 1440 × 900 desktop | PASS — no horizontal overflow; visual review |
| Mobile menu | PASS — open and navigate to About; closes after navigation |
| Anchor links | PASS — all in-document targets exist |
| Resume | PASS — HTTP success and PDF file signature checked |
| All 10 project images | PASS — decoded each in Chromium |
| Carousel arrows/dots | PASS — both carousels, wraparound behavior |
| Slideshow pause/resume | PASS — exercised on compiled preview with normal motion |
| Form required input and simulated provider acceptance | PASS — intercepted HTTP request, checked payload, confirmation state and cleared fields |
| Form simulated 429 | PASS — error state and retained input |
| Built site, missing Formspree configuration | PASS — no outgoing request, honest status, prefilled email-client link |
| Actual email notification delivery | PENDING OWNER SETUP — real Formspree form ID/verified destination required; no actual email sent |
| External social pages and user email client | Link destinations inspected; third-party account availability/authentication and actual outbound email-client sending were not verified |
| GitHub/Vercel production deployment | NOT PERFORMED — follow README to preview and deploy safely |

Browser verification used local Chromium at the listed viewport sizes; physical-device and Safari testing were not performed. Simulated provider responses are not proof of actual inbox delivery. Provider filtering/quota/delivery depends on owner configuration; confirm one real test after configuration.

## Release content

Clean project source, package lock, original public assets, .env.example, README setup/deployment guidance and automated form tests. Excludes .git, node_modules, dist, .vercel, and actual environment secrets.
