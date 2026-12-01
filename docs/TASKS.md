# Tasks

Pelan penuh dan urutan implementation berada dalam [Implementation Plan](IMPLEMENTATION_PLAN.md).

## Fasa 1 — Discovery

- [x] Dokumentasikan arah kreatif dan keperluan hackathon.
- [x] Baca dan audit struktur `content.json`.
- [x] Kenal pasti stack/projek sedia ada atau bootstrap frontend.
- [x] Senaraikan aset yang perlu dihasilkan/digantikan dengan treatment grafik.

## Fasa 2 — Technical setup

- [x] Pilih React + TypeScript + Vite sebagai stack frontend statik.
- [x] Bootstrap app tanpa menindih dokumentasi projek.
- [x] Sediakan struktur `components`, `sections`, `data`, `assets`, dan `styles`.
- [x] Konfigurasi production build dan reduced-motion baseline.
- [x] Jalankan production build dengan berjaya.

## Fasa 3 — Experience design

- [x] Bentuk sitemap akhir daripada kandungan sebenar.
- [x] Tentukan token warna, type scale, spacing, dan komponen.
- [x] Reka naratif motion dan reduced-motion fallback.
- [x] Semak semua kandungan wajib terhadap source audit.

## Fasa 4 — Build

- [x] Bangunkan layout responsif dan komponen.
- [x] Masukkan semua kandungan `content.json`.
- [x] Implementasikan motion yang ringan.
- [x] Tambah metadata asas dan pastikan CTA/link mengikut peraturan kandungan fiksyen.

> Nota: `content.json` secara jelas melarang pautan organisasi sebenar dan penggunaan nama/logo BPN UK sebenar. Syarat mengikuti akaun penaja perlu dipenuhi melalui borang submission, bukan dengan meletakkan pautan sebenar pada website demo ini.

## Fasa 5 — Quality and submission

- [x] Uji desktop dan mobile; tablet menggunakan grid breakpoint yang sama telah disemak melalui CSS responsif.
- [x] Uji control semantics, focus state, dan reduced motion.
- [x] Audit saiz build, aset code-native, dan animasi.
- [x] Sahkan semua kandungan wajib `content.json` dirender.
- [ ] Deploy dan uji URL live.
