# Full Implementation Plan — Rantau UK ’26

> Dokumen ini ialah urutan kerja sebelum dan semasa membina website. Ia digunakan sebagai satu sumber semakan untuk memastikan website lengkap, responsif, dan mematuhi keperluan hackathon.

## 0. Prinsip projek

- **Frontend sahaja.** Tiada login, database, CMS, atau API backend diperlukan.
- **`content.json` ialah sumber kebenaran.** Semua kandungan yang dibekalkan mesti wujud dalam UI; tiada fakta atau pautan baharu akan direka tanpa persetujuan.
- **Mobile-first.** Versi mobile bukan versi desktop yang dikecilkan.
- **Modern Malaysian Heritage.** Songket ialah identiti utama; Wau Bulan ialah signature; anyaman mewakili komuniti. Batik dan ukiran Melayu hanyalah aksen terhad.
- **Motion mesti bermakna dan ringan.** Jika pengguna memilih reduced motion, laman kekal lengkap dan mudah digunakan.

## 1. Discovery dan content audit

### Kerja yang akan dibuat

1. Baca setiap objek, array, teks, URL, imej, dan metadata dalam `content.json`.
2. Sediakan matriks kandungan: medan sumber → seksyen UI → komponen → status siap.
3. Kenal pasti kandungan yang bersifat wajib, pilihan, atau memerlukan pautan luar.
4. Semak bahan rasmi yang sudah ada: logo, foto, pautan sosial, identiti penaja, dan aset acara.
5. Tetapkan senarai asset yang perlu dihasilkan sendiri atau diganti dengan treatment grafik.

### Output

- `docs/CONTENT.md` dikemas kini dengan inventori lengkap.
- Checklist audit yang membuktikan setiap item `content.json` telah dipaparkan.
- Senarai aset rasmi dan status lesen/penggunaan.

### Definition of done

- Tiada medan kandungan yang tidak mempunyai destinasi UI.
- Semua URL yang disediakan direkod untuk diuji kemudian.

## 2. Keputusan teknikal dan setup

### Cadangan keputusan

Gunakan aplikasi frontend statik dengan TypeScript dan sistem komponen (contohnya Vite + React), CSS tersusun, dan animasi berasaskan transform/opacity. Keputusan muktamad dibuat selepas audit repo dan kandungan.

### Kerja yang akan dibuat

1. Semak keadaan repo dan pilih setup paling ringan.
2. Bootstrap projek jika repo masih kosong.
3. Pasang hanya dependency yang perlu untuk UI, icon, dan motion.
4. Sediakan struktur folder untuk komponen, data, aset, dan style.
5. Tambahkan lint/build scripts serta konfigurasi deployment statik.

### Struktur sasaran

```text
src/
├── components/       # komponen UI kecil dan reusable
├── sections/         # seksyen halaman utama
├── data/             # kandungan yang dipetakan daripada content.json
├── assets/           # motif, ilustrasi, dan imej yang digunakan projek
├── styles/           # token, global style, dan responsive utilities
├── App.*
└── main.*
```

### Definition of done

- `dev`, `build`, dan preview berfungsi.
- Build tidak bergantung pada backend atau secret environment variable.

## 3. Information architecture dan content mapping

### Susunan halaman sasaran

| Urutan | Seksyen | Tujuan | Bahasa visual |
| --- | --- | --- | --- |
| 1 | Navigation | Akses cepat dan CTA | Navy bersih, gold underline |
| 2 | Hero / Departure | Perkenalkan Rantau UK dan naratif perjalanan | Flight path, Wau Bulan, bintang halus |
| 3 | About / Vision | Terangkan tujuan organisasi | Cream, tekstur batik sangat halus |
| 4 | The Journey | Jambatan Malaysia–UK | Garisan flight bertukar corak songket |
| 5 | Community | Tunjukkan manusia, hubungan, atau inisiatif | Anyaman sebagai jaringan |
| 6 | Events / Festival | Pusat maklumat acara dan CTA | Boarding pass, songket, terracotta terkawal |
| 7 | Partners / Sponsors | Hargai pihak berkaitan dan pautan wajib | Logo/pautan yang jelas |
| 8 | Footer / Arrival | Penutup, sosial, dan maklumat penting | Wau Bulan + “You've arrived.” |

> Nama seksyen dan urutan akan dilaras mengikut kandungan sebenar `content.json`; jadual ini ialah rangka pengalaman, bukan alasan untuk mengabaikan medan sumber.

### Kerja yang akan dibuat

1. Petakan semua kandungan kepada satu seksyen sahaja sebagai lokasi utama.
2. Tentukan anchor navigation dan CTA untuk setiap seksyen.
3. Tentukan keadaan empty/optional apabila sumber tidak menyediakan sesuatu kandungan.
4. Rancang susunan mobile yang mengutamakan maklumat sebelum dekorasi.

### Definition of done

- Sitemap akhir diluluskan oleh kandungan sebenar.
- Pengguna boleh sampai ke semua kandungan penting dalam satu atau dua interaksi daripada navigation.

## 4. Visual system dan asset direction

### Token awal

| Token | Tujuan |
| --- | --- |
| Navy | Latar hero, teks utama gelap, footer |
| Antique gold | Flight path, songket, border, interaksi aktif |
| Warm cream | Latar kandungan dan ruang bernafas |
| Terracotta | CTA atau event highlight secara sparing |
| Ink / charcoal | Teks body dan kontras boleh baca |

### Komponen visual

1. **Songket:** corak geometri nipis pada divider, frame, dan boarding pass; opacity rendah pada latar cream sahaja.
2. **Wau Bulan:** satu ilustrasi signature pada hero dan satu treatment penutup/footer; bukan berulang di setiap seksyen.
3. **Anyaman:** garis bersilang sebagai elemen hubungan di Community, tetapi tidak mengganggu teks/kad.
4. **Batik:** tekstur abstrak minimal di belakang media atau di section About.
5. **Ukiran Melayu:** line art sangat nipis pada corner/frame pilihan.

### Tipografi dan layout

- Display serif editorial untuk headline, digandingkan dengan sans-serif yang mudah dibaca untuk body/UI.
- Gunakan scale responsif, line-length terkawal, dan ruang kosong yang banyak.
- Jadikan pattern sebagai detail—bukan pengganti hierarchy, kontras, atau kandungan.

### Definition of done

- Semua visual konsisten dengan mockup arah seni yang telah dipersetujui.
- Tiada corak penuh yang mengurangkan kebolehbacaan atau menjadikan laman terlalu sibuk.

## 5. Motion design plan

### Prinsip motion

- Satu naratif utama: **berangkat → perjalanan → berhubung → tiba di rumah**.
- Gunakan `transform` dan `opacity` supaya motion kekal lancar.
- Animasi sekali apabila masuk viewport; elakkan motion yang berulang tanpa tujuan.
- Sediakan `prefers-reduced-motion` untuk menghentikan floating, perjalanan pesawat, dan scroll reveal yang tidak perlu.

### Choreography

| Kawasan | Motion | Trigger | Tempoh anggaran |
| --- | --- | --- | --- |
| Hero | Flight path gold dilukis KL → London; pesawat kecil bergerak sekali | Page load | 1.2–1.8s |
| Hero | Flight path berakhir sebagai tali Wau Bulan | Selepas laluan siap | 0.5s |
| Hero / Footer | Wau Bulan floating dan sway yang sangat halus | Ambient | 6–10s loop |
| Songket divider | Reveal mendatar | Scroll masuk viewport | 0.5–0.7s |
| Community | Garisan anyaman bersambung, kad masuk bertahap | Scroll masuk viewport | 0.4–0.7s |
| Event pass | Slide/reveal seperti boarding pass dicetak | Scroll masuk viewport | 0.6–0.8s |
| Cards / CTA | Lift/tilt kecil + shadow | Hover/focus desktop | 0.2–0.3s |
| Arrival | Copy dan Wau Bulan fade in | Scroll masuk viewport | 0.6s |

### Had prestasi

- Tiada autoplay video berat untuk hero.
- Tiada scroll-jacking.
- Tiada parallax kompleks pada mobile.
- Motion dekoratif dinyahaktifkan dalam reduced motion; kandungan mesti kekal muncul serta-merta.

### Definition of done

- Motion menyokong pemahaman perjalanan, bukan mengalih perhatian.
- Mobile kekal lancar dan pengguna reduced motion menerima versi statik yang lengkap.

## 6. Implementation berperingkat

### Milestone A — Foundation

- Setup projek dan font.
- Token warna, spacing, radius, shadow, dan breakpoint.
- Page shell, container, responsive navigation, button/link styles.

### Milestone B — Content-first layout

- Bina setiap seksyen dengan teks/data sebenar `content.json` dahulu.
- Bina card, tag, link, CTA, dan footer sebagai komponen reusable.
- Pastikan struktur semantic: heading order, landmarks, list, dan button/link yang betul.

### Milestone C — Heritage layer

- Masukkan songket divider, Wau Bulan, anyaman, batik, dan ukiran satu demi satu.
- Semak kontras, mobile crop, dan sama ada dekorasi mengganggu kandungan.

### Milestone D — Motion layer

- Implementasikan choreography daripada Seksyen 5.
- Tambah intersection/viewport trigger yang tidak menghalang rendering.
- Sediakan reduced-motion variant dan fallback tanpa JavaScript jika sesuai.

### Milestone E — Polish

- States untuk hover, focus, active, dan menu mobile.
- Favicon, page title, description, social preview asas jika aset tersedia.
- Semak pautan penaja: `@bpn.uke`, `@ames.officials`, dan `@swarif.ai`.

## 7. Responsive plan

### Mobile

- Navigation menjadi menu yang boleh diakses.
- Hero copy kekal di atas/bersebelahan visual tanpa teks bertindih dengan Wau Bulan.
- Kad ditukar kepada satu kolum atau scroll yang disengajakan.
- Pattern dikurangkan sebelum mengecilkan teks.
- Animation hero dipendekkan dan decoratif motion boleh dimatikan.

### Tablet

- Gunakan dua kolum apabila kandungan cukup lebar.
- Pastikan grid Community dan event tidak menjadi terlalu padat.

### Desktop

- Gunakan hierarchy editorial, ruang kosong besar, dan hero Wau Bulan di sisi kanan.
- Card grid boleh menggunakan tiga kolum apabila kandungan sesuai.

### Breakpoint verification

- Semak sekurang-kurangnya 360px, 768px, 1024px, dan 1440px.
- Semak zoom browser 200% untuk teks dan navigation.

## 8. Accessibility dan quality assurance

### Accessibility checklist

- [ ] Heading mengikut hierarki logik.
- [ ] Kontras teks dan CTA mencukupi.
- [ ] Semua navigasi dan interaksi boleh guna keyboard.
- [ ] Focus state jelas.
- [ ] Imej dekoratif diabaikan oleh screen reader; imej bermakna mempunyai alt text yang tepat.
- [ ] Motion mengikut `prefers-reduced-motion`.
- [ ] Maklumat penting tidak hanya disampaikan melalui warna, hover, atau animasi.

### Functional and visual QA

- [ ] Semua medan `content.json` muncul dalam UI.
- [ ] Semua external link diuji.
- [ ] Menu mobile, anchor link, dan CTA berfungsi.
- [ ] Tiada overflow mendatar yang tidak disengajakan.
- [ ] Imej tidak pecah dan semua layout stabil semasa muat.
- [ ] Animasi tidak menghalang klik atau mengganggu scroll.

### Performance QA

- [ ] Imej dimampatkan dan diberi saiz yang sesuai.
- [ ] Font tidak terlalu banyak weight/fail.
- [ ] Motion menggunakan property mesra GPU jika sesuai.
- [ ] Build production tiada error/warning kritikal.
- [ ] Audit Lighthouse/DevTools dibuat sebelum deployment.

## 9. Deployment dan handoff

### Kerja yang akan dibuat

1. Pilih host statik yang sesuai dengan stack.
2. Jalankan build production dalam persekitaran bersih.
3. Deploy daripada branch yang dipersetujui.
4. Uji URL live pada desktop dan mobile.
5. Sahkan sekali lagi semua kandungan dan pautan selepas deployment.
6. Commit perubahan akhir dengan mesej yang jelas.

### Final definition of done

- Website live dan boleh diakses melalui URL submission.
- Semua kandungan `content.json` dipaparkan dan boleh dibaca.
- Laman responsif, keyboard-friendly, serta menyokong reduced motion.
- Motion, aset, dan layout mengekalkan arah **Modern Malaysian Heritage**.
- Repo mempunyai build yang reproducible dan dokumentasi yang dikemas kini.

## 10. Urutan kerja seterusnya

1. [x] Audit `content.json`.
2. [x] Muktamadkan stack dan bootstrap app.
3. [x] Kemas kini content mapping + sitemap mengikut data sebenar.
4. [x] Bina foundation responsif.
5. [x] Bina seksyen menggunakan kandungan sebenar.
6. [x] Tambah heritage visual.
7. [x] Tambah motion dan reduced-motion fallback.
8. [ ] Uji, optimize, deploy, dan buat audit akhir.
