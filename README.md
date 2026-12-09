<div align="center">

# Rantau UK ’26

**Malaysian Diaspora Network UK — Far from home, close at heart.**

A responsive community website for a (fictional) network of Malaysians living in Britain, designed with a **Modern Malaysian Heritage** editorial look for the **WEB ’26 Hackathon**.

[**Live demo →**](https://rantau-devnifyx.vercel.app/)

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

![Rantau UK hero section](screenshots/01-hero.webp)

</div>

> **Note:** All organisation statistics, committee profiles, testimonials, contact details, and Festival Rantau 2027 schedules are fictional demo content created for showcase purposes.

## Contents

- [About the project](#about-the-project)
- [Page tour](#page-tour)
- [Mobile](#mobile)
- [Tech stack](#tech-stack)
- [Accessibility & performance](#accessibility--performance)
- [Project structure](#project-structure)
- [Getting started](#getting-started)

## About the project

*Merantau* means leaving home to find your way in the world, and *anak rantau* are the people who do it. Rantau UK imagines the website for a volunteer-run network that links Malaysian students, families, professionals and 42 community associations across seven UK chapters.

The design blends Malaysian craft motifs (songket, batik, ukiran, wau bulan, bunga raya) with a London skyline, using a midnight-navy, cream and gold palette and an editorial serif type scale. The whole site is a single scrolling page built as one React app, with all copy kept in a JSON file.

## Page tour

### Hero & Community pillars

A full-width KL-to-London hero with a wau kite tracing the flight path between the Petronas Towers and Westminster. Below it, three pillars (*Culture*, *People*, *Opportunity*) sit on a woven gold ribbon, followed by a boarding-pass banner. The sticky nav highlights the section you are reading and shows a scroll-progress bar.

### 01 — About

Explains *merantau* and the network’s story, with a card listing the seven regional chapters and a row of counters (founded 1998, 42 associations, 7 chapters, 5,800+ members, 100% volunteer-run) that count up as they scroll into view.

![About section](screenshots/02-about.webp)

### 02 — Our Journey

An alternating timeline of eight milestones from 1998 to 2026, from a kitchen table in Bloomsbury to a nationwide network, each with its own heritage illustration over a twilight Westminster backdrop.

![Journey timeline](screenshots/03-journey.webp)

### 03 — Vision, Mission & Values

Side-by-side Vision and Mission cards, four commitments (*Connect*, *Support*, *Celebrate*, *Give back*) and the Malaysian values the network carries: *Muhibbah*, *Gotong-royong* and *Hormat*.

![Vision, mission and values](screenshots/04-vision.webp)

### 04 — People & Community

An eight-member committee grid with each person’s hometown-to-UK journey and a short quote, followed by community testimonials and *Get Involved* cards that open the action modal.

![Committee grid](screenshots/05-people.webp)

### 05 — Festival Rantau 2027

The festival landing area: dates and an early-bird ticket call to action, headline numbers, and five highlight cards (Jalan Makan, Pentas Utama, Kampung Kids, Rantau Talks, Pasar Malam). Each card has a short MP4 preview that plays on hover on desktop or with a tap-to-play button on touch screens, and jumps to its slot in the schedule.

![Festival Rantau 2027](screenshots/06-festival.webp)

The programme has Day 1 / Day 2 tabs (keyboard support for `←` `→` `Home` `End`) next to the ticket tiers.

![Festival programme and tickets](screenshots/07-programme.webp)

### 06 — Contact

A *You’ve arrived* closing banner with the wau and bunga raya, plus contact details, helpline and social links. Each email and number has a copy button with an inline *Copied* confirmation.

![Contact footer](screenshots/08-contact.webp)

### Join / Get involved modal

Every *Join*, *Volunteer* and *Apply* button opens one accessible dialog. Here the visitor picks their nearest chapter and sees a summary. It is an interactive preview only: no personal data is collected or stored.

![Join Rantau UK modal](screenshots/09-join-modal.webp)

## Mobile

The layout has desktop, tablet and mobile breakpoints. On phones the nav collapses into a keyboard-accessible menu (`Escape` closes it) and the cards and stats stack into a single column.

<p align="center">
  <img src="screenshots/10-mobile-hero.webp" alt="Mobile hero" width="280" />
  &nbsp;&nbsp;
  <img src="screenshots/11-mobile-festival.webp" alt="Mobile festival section" width="280" />
</p>

## Tech stack

| Area | Choice |
| --- | --- |
| UI | **React 19** (`react`, `react-dom`) |
| Language | **TypeScript 5.9** |
| Build | **Vite 8** with `@vitejs/plugin-react` |
| Styling | Hand-written CSS (`src/styles/global.css`, `src/styles/reference-match.css`) |
| Icons | `lucide-react`, `react-icons` and custom SVG icons |
| Content | Structured site copy in `src/data/content.json` |
| Hosting | Vercel |

## Accessibility & performance

- Semantic landmarks, labelled sections and a logical heading order.
- `IntersectionObserver`-driven active nav highlighting and scroll-reveal animations, which are switched off under `prefers-reduced-motion`.
- Dialog with focus trap (`Tab` / `Shift+Tab`), `Escape` to close, body scroll lock and focus restored to the button that opened it.
- Screen-reader toast notifications through `aria-live="polite"`.
- Keyboard tab switching in the festival programme.
- WebP artwork with explicit `width` / `height`, lightweight 5.5 s MP4 previews, and `content-visibility` on off-screen sections.
- Open Graph and Twitter preview tags with a dedicated `og-cover.jpg`.

## Project structure

```text
rantau-uk/
├── index.html                  # Document metadata, Open Graph preview tags, and favicons
├── public/                     # Favicons, Apple Touch Icon, and og-cover.jpg preview card
├── screenshots/                # Images used in this README
└── src/
    ├── App.tsx                 # Page shell, hero, navigation, modal, and toast state
    ├── main.tsx                # React root mount and stylesheet imports
    ├── assets/generated/       # WebP artwork, portraits, and festival MP4 clips
    ├── components/             # Section, icon, modal, and animation components
    │   ├── AboutSection.tsx
    │   ├── JourneySection.tsx
    │   ├── VisionSection.tsx
    │   ├── CommunitySection.tsx
    │   ├── FestivalSection.tsx
    │   ├── FooterSection.tsx
    │   ├── ActionModal.tsx
    │   ├── BoardingPass.tsx, WeaveRibbon.tsx, CountUpNumber.tsx, …
    ├── data/content.json       # Site copy, timeline, people, and festival data
    ├── hooks/useScrollReveal.ts# IntersectionObserver scroll-reveal hook
    └── styles/
        ├── global.css          # Theme variables and base rules
        └── reference-match.css # Section layouts and responsive rules
```

## Getting started

### Prerequisites

- **Node.js** 18 or newer, and **npm**

### Run locally

```bash
npm install
```

```bash
npm run dev
```

Vite starts the development server at `http://localhost:5173`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |

### Editing content

Most text on the page (timeline, committee, values, festival schedule, contact details) lives in [`src/data/content.json`](src/data/content.json), so copy changes don’t need any component edits.
