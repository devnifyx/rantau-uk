# Tech Stack

## Keputusan muktamad

| Lapisan | Pilihan | Sebab |
| --- | --- | --- |
| App | React 19 + TypeScript | Komponen reusable untuk kandungan padat dan type safety |
| Build | Vite | Pantas untuk development dan menghasilkan static production build |
| Styling | CSS biasa + custom properties | Token design yang jelas, zero runtime styling overhead |
| Animasi | CSS + Web Animations API bila perlu | Motion ringan yang menghormati reduced motion tanpa library berat |
| Hosting | Static hosting | Memenuhi keperluan frontend-only |

## Prinsip pemilihan

Stack mesti menyokong frontend statik, deployment mudah, responsiviti, serta animasi yang ringan.

## Keperluan minimum

- Framework atau static-site setup yang sesuai untuk frontend sahaja.
- CSS responsif dengan custom properties untuk design token.
- Animasi yang boleh diuruskan tanpa membebankan prestasi.
- Build output yang boleh dihoskan secara statik.

## Struktur projek

```text
src/
├── assets/       # asset visual milik projek
├── components/   # elemen reusable: navigation, cards, CTA
├── data/         # kandungan daripada source data
├── sections/     # seksyen utama homepage
├── styles/       # global style dan design tokens
├── App.tsx
└── main.tsx
```

## Commands

- `npm run dev` — jalankan local development server.
- `npm run build` — type-check dan jana static production build.
- `npm run preview` — preview hasil build.
