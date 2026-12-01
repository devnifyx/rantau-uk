# Experience Design — Fasa 3

## Keputusan utama

Website dibina sebagai satu **narrative single-page experience**. Pengunjung bergerak daripada rasa “berangkat dari rumah” kepada rasa “tiba dalam komuniti”—tanpa menyembunyikan kandungan penting di dalam terlalu banyak tab atau modal.

Label **“Demo content — fictional organisation”** muncul dalam demo bar di bahagian paling atas dan sekali lagi di footer. Ia bukan hanya disclaimer di akhir halaman.

## Sitemap akhir

| Urutan | ID / anchor | Label navigasi | Kandungan source | Tujuan pengalaman |
| ---: | --- | --- | --- | --- |
| 0 | `#top` | — | `_notice` | Demo bar kekal kelihatan sebelum kandungan |
| 1 | `#home` | Home | `about.name`, tagline, CTA | Hero: Malaysia → UK journey |
| 2 | `#about` | About | `about` + `about.key_facts` + chapters | Terangkan siapa Rantau UK dan skala komuniti |
| 3 | `#journey` | Our journey | `history.milestones` | Timeline 1998–2026 sebagai perjalanan songket |
| 4 | `#vision` | What we stand for | `vision_mission` | Vision, mission, commitments dan values |
| 5 | `#community` | Community | `committee`, testimonials, get involved | Manusia di belakang rangkaian dan jalan untuk terlibat |
| 6 | `#festival` | Festival 2027 | `flagship_event` | Tarikan utama: acara, highlights, programme, tickets |
| 7 | `#contact` | Contact | `contact`, `footer` | Contact details, social handles dan demo notice |

## Content hierarchy bagi setiap seksyen

### 1. Home / Hero

- Eyebrow: `RANTAU UK ’26`.
- `about.tagline` sebagai headline utama.
- Sokong dengan satu ayat ringkas daripada `about.summary`.
- CTA primary scroll ke `#festival`; CTA secondary scroll ke `#join` di Community.
- Visual: flight path bermula di Kuala Lumpur, menuju London, lalu menjadi tali Wau Bulan.

### 2. About

- `about.full_name`, `about.full_name_malay`, `about.name_meaning`, `summary`, dan `description`.
- Lima `key_facts` sebagai fact strip.
- Tujuh `chapters` sebagai chips/list yang mudah dibaca.
- Visual: cream paper, delicate songket divider dan batik texture pada opacity sangat rendah.

### 3. Our journey

- `history.intro` diikuti semua lapan milestones mengikut tahun menaik.
- Layout desktop berbentuk timeline dua sisi; mobile menukar kepada satu garis menegak.
- Tiada peta sebenar digunakan. Connection antara UK city boleh menjadi ilustrasi abstrak sahaja.

### 4. What we stand for

- Vision dan mission diberi prominence sebagai editorial quote blocks.
- Empat commitments dalam card grid: Connect, Support, Celebrate, Give back.
- Tiga values: Muhibbah, Gotong-royong, Hormat sebagai compact definition list.

### 5. Community

- Header memperkenalkan `committee.term` dan `committee.intro`.
- Semua lapan committee members dalam grid portrait/card; setiap card memaparkan name, role, hometown, UK base, bio dan quote.
- `#join` menjadi anchor untuk empat get-involved options.
- Dua testimonials menjadi social proof, bukan carousel autoplay.
- Visual: woven-line network menyatukan grid, tetapi diletakkan di belakang kandungan.

### 6. Festival 2027

- Hero event: name, edition, tagline, date display, hours, fictional venue dan description.
- Four last-year facts sebagai festival proof strip.
- Five highlights dalam card grid.
- Two-day programme sebagai accessible tabs/accordion: satu hari terbuka secara default, kedua-duanya tetap tersedia pada keyboard.
- Four ticket types dalam pricing cards; three source CTAs scroll ke tickets/volunteer/stalls mock actions.
- CTA tidak menghantar data atau membayangkan tempahan sebenar.

### 7. Contact / Arrival

- Kedua-dua email, helpline sample dan sample address dipaparkan sebagai demo contact info.
- Semua social handles dipaparkan sebagai teks dan href `#`.
- Footer `footer.text` digunakan verbatim atau setara tanpa menghilangkan sifat demo/fiksyen.
- Visual penutup: Wau Bulan dan copy “You’ve arrived.”

## Design token specification

### Colour

| Token | Nilai | Kegunaan |
| --- | --- | --- |
| `--ink-950` | `#0B1033` | Hero, footer, text on light |
| `--ink-800` | `#202855` | Secondary dark surfaces |
| `--gold-500` | `#D7A43B` | Songket, active states, line art |
| `--gold-300` | `#F4D98D` | Light gold highlight |
| `--cream-50` | `#FFFDF8` | Main light background |
| `--cream-100` | `#F4EDE1` | Section variation, card surface |
| `--terracotta-600` | `#AE573A` | CTA accent and event signal |
| `--terracotta-100` | `#F2D9CF` | Soft accent surface |
| `--text-muted` | `#53607A` | Secondary body text |
| `--white` | `#FFFFFF` | High-contrast light text |

### Typography

| Role | Font approach | Desktop | Mobile |
| --- | --- | ---: | ---: |
| Display | Editorial serif fallback stack | clamp(3rem, 6vw, 6.5rem) | clamp(2.75rem, 12vw, 4.25rem) |
| H1 | Editorial serif fallback stack | clamp(2.6rem, 5vw, 5rem) | clamp(2.25rem, 10vw, 3.6rem) |
| H2 | Editorial serif fallback stack | clamp(2rem, 3.2vw, 3.4rem) | clamp(1.8rem, 8vw, 2.7rem) |
| Body | Clean sans-serif system stack | 1rem / 1.7 | 1rem / 1.65 |
| Eyebrow / label | Uppercase sans-serif, letter-spaced | 0.75rem | 0.7rem |

Implementation akan bermula dengan system font stack supaya loading kekal pantas. Custom web font hanya ditambah jika ia meningkatkan hasil akhir tanpa menjejaskan performance.

### Spacing, layout, dan shape

| Token | Nilai |
| --- | --- |
| `--space-1` → `--space-7` | 0.5rem, 0.75rem, 1rem, 1.5rem, 2rem, 3rem, 5rem |
| `--page-gutter` | clamp(1.25rem, 4vw, 5rem) |
| `--content-max` | 76rem |
| `--radius-sm` / `--radius-lg` | 0.75rem / 1.5rem |
| `--shadow-card` | soft navy-tinted shadow; no harsh black shadow |
| Breakpoints | 360px, 768px, 1024px, 1440px verification targets |

## Component inventory

| Component | Type | Reused in |
| --- | --- | --- |
| `DemoBanner` | global | Top bar + footer statement |
| `SiteHeader` / `MobileMenu` | global | All page positions |
| `SectionIntro` | reusable | About, Journey, Vision, Community, Festival |
| `Button` / `TextLink` | reusable | Hero, festival, get involved |
| `SongketDivider` | decorative | Hero exit, section transitions |
| `FactStrip` | data display | About and Festival |
| `Timeline` / `TimelineItem` | data display | Journey |
| `CommitmentCard` | data display | Vision |
| `ValueList` | data display | Vision |
| `CommitteeCard` | data display | Community |
| `Testimonial` | data display | Community |
| `GetInvolvedCard` | CTA | Community |
| `FestivalHero` | section | Festival |
| `HighlightCard` | data display | Festival |
| `ProgrammeSchedule` | interactive disclosure | Festival |
| `TicketCard` | data display + mock CTA | Festival |
| `MockActionModal` / `Toast` | local interaction | Join, tickets, volunteer, stall |
| `ContactFooter` | global | Arrival |

## Interaction and motion spec

| Interaction | Default experience | Reduced-motion experience |
| --- | --- | --- |
| Page arrival | Flight path draws KL → London; Wau appears after | Static flight path + Wau visible immediately |
| Wau | Barely perceptible floating/sway | No floating |
| Scroll reveal | Opacity + 16px translate, once per section | Content visible immediately |
| Songket divider | Horizontal reveal | Static divider |
| Anyaman | Lines draw in before Committee cards | Static subtle linework or hidden |
| Buttons/cards | 2–4px lift, colour/shadow transition | Colour/focus change only |
| Programme | User-controlled expand/collapse | Same behaviour; no animated height |
| CTA modal/toast | Short fade/scale | Instant state change |

Durations: 160–240ms for hover/focus, 420–700ms for entry, maximum 1.8s for hero narrative. Animation uses only `opacity` and `transform` wherever practical.

## Responsive rules

- **Mobile (360–767px):** one-column flow, navigation drawer, no overlapping hero copy/illustration, no decorative parallax.
- **Tablet (768–1023px):** two-column cards where content allows; timeline becomes more spacious but remains linear.
- **Desktop (1024px+):** full editorial hero, three-column committee/highlight grids, two-sided history rhythm.
- All cards retain readable line length; decorative elements are reduced before text size or tap target size is reduced.

## Fasa 3 exit criteria

- [x] Sitemap akhir mempunyai anchor bagi semua kandungan source.
- [x] Design token, typography, layout, dan component inventory ditentukan.
- [x] Motion dan reduced-motion counterpart ditentukan bagi setiap animasi utama.
- [x] Semua 5 required sections telah disemak terhadap source audit dan dimasukkan ke dalam pengalaman halaman.
