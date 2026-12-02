# Content Inventory

## Sumber kebenaran

[`src/data/content.json`](../src/data/content.json) (v2.1, 26 Nov 2026) ialah sumber kandungan tunggal untuk website. Ia telah diaudit pada Fasa 1.

## Peraturan kandungan yang wajib

- Semua kandungan menggambarkan **organisasi fiksyen** untuk WEB ’26 hackathon. Jangan persembahkan Rantau UK, orang, sejarah, angka, lokasi, atau contact details sebagai fakta dunia sebenar.
- Paparkan label jelas dan sentiasa kelihatan: **“Demo content — fictional organisation”**.
- Website mesti dalam bahasa **Inggeris**. Perkataan Melayu yang memang berada dalam kandungan boleh dikekalkan.
- Semua social media/external links mesti menggunakan `#`; jangan pautkan ke organisasi, akaun, venue, atau ticketing sebenar.
- Riverside Fields ialah lokasi fiksyen—gunakan ilustrasi/treatment grafik, bukan peta lokasi sebenar.
- Tiada data pengguna sebenar boleh dikumpulkan atau disimpan melalui CTA/form.
- Jangan guna nama/logo BPN UK sebenar, crest rasmi, atau Jata Negara.
- Semua tarikh dan masa merujuk kepada **Europe/London**.

## Seksyen wajib dan pemetaan UI

| Sumber | Kandungan | Destinasi UI | Status |
| --- | --- | --- | --- |
| `about` | Nama, tagline, maksud “merantau”, summary, description, 5 key facts, 7 chapters, 2 hero CTA, Malay full name | Hero, About, facts strip, chapters, Join CTA | Dirancang |
| `history` | Intro + 8 milestones (1998–2026) | Journey / History timeline | Dirancang |
| `vision_mission` | Vision, mission, 4 commitments, 3 values | Vision & Mission | Dirancang |
| `committee` | Term, intro, 8 member profiles | Committee grid/modal or expandable cards | Dirancang |
| `flagship_event` | Festival details, 4 stats, 5 highlights, 2-day programme, 4 ticket types, 3 CTA | Festival hub, programme, tickets, CTA | Dirancang |
| `contact` | 2 emails, helpline, sample address, 4 social handles | Contact/footer | Dirancang |
| `footer` | Fictional-content footer copy | Footer | Dirancang |

## Optional content yang akan digunakan jika membantu UX

| Sumber | Kandungan | Cadangan UI |
| --- | --- | --- |
| `optional_extras.testimonials` | 2 testimonials | Community voices / carousel statik |
| `optional_extras.get_involved` | 4 ways to help | Get involved cards / mock success interaction |
| `brand_suggestions` | Tone, motifs, palette/avoid list | Rujukan design system sahaja |

## Kandungan teras yang telah disahkan

- Identiti: **Rantau UK — Malaysian Diaspora Network UK**, founded 1998; tagline “Far from home, close at heart.”
- Komuniti: 42 affiliated associations, 7 regional chapters, 5,800+ members, volunteer-run.
- Committee: 8 fictional profiles untuk term 2025–2027.
- Flagship: **Festival Rantau 2027**, Sat 12 – Sun 13 June 2027, 11:00–21:00, Riverside Fields (fictional), Europe/London.
- Festival mempunyai 5 highlights, 11 programme items, 4 ticket types, dan 3 CTA.
- Social handles yang perlu dipaparkan: Instagram/TikTok `@rantau_uk_demo`, Facebook `Rantau UK (demo)`, LinkedIn `rantau-uk-demo`—semuanya menuju ke `#`.

## Audit sebelum submission

- [ ] Semua medan `content.json` dipaparkan sekurang-kurangnya sekali dalam UI.
- [ ] Label “Demo content — fictional organisation” kelihatan pada setiap viewport yang relevan.
- [ ] Semua pautan luaran menggunakan `#` dan tiada lokasi sebenar dipetakan.
- [ ] Salinan teks disemak di desktop dan mobile.
- [ ] Tarikh/masa acara jelas menggunakan UK time.
- [ ] Semua CTA menunjukkan mock interaction atau scroll dalaman sahaja.
