# Content Audit — Fasa 1

## Ringkasan

Audit ini mengesahkan 5 seksyen wajib dan menentukan skop UI yang mesti siap sebelum submission. Semua data daripada `content.json` adalah demo/fiksyen.

## Required-section coverage

| Seksyen | Bilangan item | Keperluan build |
| --- | ---: | --- |
| About | 5 key facts, 7 chapters, 2 CTA | Hero, about narrative, stats, chapters, join action |
| History | 8 milestones | Timeline yang responsive dan boleh dibaca pada mobile |
| Vision & Mission | 4 commitments, 3 values | Statement utama + card/grid commitment dan values |
| Committee | 8 profiles | Card bagi setiap ahli dengan name, role, bases, bio, quote |
| Flagship event | 4 stats, 5 highlights, 11 programme entries, 4 tickets, 3 CTA | Festival hub lengkap, bukan sekadar teaser |

## Content-to-component plan

| Komponen | Data source | Catatan |
| --- | --- | --- |
| `DemoBanner` | `_notice`, `_rules.demo_label` | Wajib jelas; gunakan exact label yang diarahkan |
| `Hero` | `about` | CTA scroll ke `#festival` dan `#join` |
| `FactStrip` | `about.key_facts` | Kelima-lima facts mesti muncul |
| `AboutSection` | `about.summary`, `description`, `name_meaning`, `chapters`, `full_name_malay` | Pastikan chapter list lengkap |
| `HistoryTimeline` | `history.milestones` | 8 entries, urutan tahun menaik |
| `VisionMission` | `vision_mission` | Vision, mission, commitments, values semuanya dipaparkan |
| `CommitteeGrid` | `committee.members` | Gunakan avatar generated/illustrated; setiap profile lengkap |
| `FestivalHub` | `flagship_event` | Details, last-year stats, highlights, programme, tickets, CTAs |
| `GetInvolved` | `optional_extras.get_involved` | Digunakan untuk target CTA/scroll dalaman |
| `ContactFooter` | `contact`, `footer` | Social href sentiasa `#`; expose sample/fake nature |

## Validation rules untuk implementation

- Jangan rename atau buang fakta yang menyampaikan kandungan source tanpa sebab UI yang jelas.
- `image_prompt` dan `avatar_prompt` ialah idea visual, bukan teks wajib untuk dipaparkan.
- CTA ticket, volunteer, stall, dan join tidak boleh menghantar data sebenar. Ia akan scroll, buka modal mock, atau memaparkan success state setempat.
- Font/visual boleh dirancang sendiri, tetapi official-looking insignia tidak boleh digunakan.
- Label demo harus muncul lebih awal daripada footer—contohnya bar kecil di top navigation—supaya jelas walaupun pengguna tidak scroll ke bawah.

## Fasa 1 exit criteria

- [x] Semua top-level key dikenal pasti.
- [x] Semua 5 required sections dipetakan kepada sekurang-kurangnya satu komponen.
- [x] Peraturan fiksyen, label demo, bahasa, links, maps, form, brand, dan timezone didokumenkan.
- [x] Kandungan optional dinilai dan dimasukkan sebagai enhancement yang tidak menghalang completion.
