# QA Report — Fasa 5

## Build dan integrity

- [x] `npm run build` berjaya pada 1 Dec 2026.
- [x] TypeScript type-check dan Vite production build selesai tanpa error.
- [x] `git diff --check` lulus.
- [x] Production output: CSS 18.69 kB (4.85 kB gzip), JavaScript 247.81 kB (77.85 kB gzip).

## Responsive verification

| Viewport | Status | Pemerhatian |
| --- | --- | --- |
| Desktop | Pass | Navigation penuh, hero Wau Bulan, flight path, hierarchy dan CTA dapat dilihat. |
| 390 × 844px | Pass | Hero menjadi satu kolum; CTA memenuhi tap target; navigation menjadi menu toggle; tiada kandungan utama hilang. |

## Interaction dan accessibility verification

- [x] Menu mobile menggunakan button dengan `aria-expanded` dan navigation boleh dibuka/dilipat.
- [x] Programme mempunyai tab buttons dengan `role="tab"` dan `aria-selected`; pertukaran Saturday/Sunday disahkan.
- [x] Ticket CTA menunjukkan status message demo dan tidak mengumpulkan data atau mengarahkan pembayaran.
- [x] Focus ring `:focus-visible` disediakan untuk button dan link.
- [x] Motion dibalut oleh `prefers-reduced-motion` fallback.
- [x] Heading bermula dengan satu `h1`, diikuti heading seksyen yang berhierarki.

## Content and rules verification

- [x] Semua lima required sections dirender daripada `src/data/content.json`.
- [x] Demo label kelihatan pada top bar dan footer.
- [x] Semua social links menggunakan `#`.
- [x] Festival venue ditanda jelas sebagai fiksyen dan tiada peta lokasi sebenar digunakan.
- [x] CTA Join, ticket, volunteer, dan stall hanyalah demo/local interaction.
- [x] Tarikh festival dipaparkan bersama `Europe/London`.

## Deployment

- [ ] Hosting statik belum dipilih atau dikonfigurasi.
- [ ] URL live belum boleh diuji.

## Seterusnya

Pilih platform deployment yang dibenarkan untuk repo ini (contohnya Vercel, Netlify, atau GitHub Pages), kemudian deploy `main` dan lakukan smoke test pada URL live.
