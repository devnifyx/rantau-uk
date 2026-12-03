# Rantau UK ’26 — Malaysian Diaspora Network UK

A responsive community web application for **Rantau UK**, crafted with a **Modern Malaysian Heritage** editorial visual direction for the **WEB ’26 Hackathon**.

> **Note:** All organisation statistics, committee profiles, testimonials, contact emails, and Festival Rantau 2027 schedules are fictional demo content created for showcase purposes.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **TypeScript 5.9**
- **Vite 8** (`@vitejs/plugin-react`)
- **Custom CSS** (`src/styles/global.css`, `src/styles/reference-match.css`) with responsive desktop, tablet, and mobile breakpoints
- **Structured Data** (`src/data/content.json`)

## Key Sections & Features

- **Hero & Smart Navigation (`src/App.tsx`)**: Full-width KL-to-London hero banner, scroll-progress bar, `IntersectionObserver`-driven active navigation highlighting, keyboard-accessible mobile menu (`Escape` support), and a floating `↑ Top` button.
- **Community Pillars & Boarding Pass (`WeaveRibbon.tsx`, `BoardingPass.tsx`)**: Cultural showcase (*Culture*, *People*, *Opportunity*) paired with a perforated boarding pass motif.
- **01 — About (`AboutSection.tsx`, `AboutIcons.tsx`, `CountUpNumber.tsx`)**: Overview of *‘merantau’*, a 7-chapter UK regional directory card, scroll-animated key fact counters (`1998`, `42`, `7`, `5,800+`, `100%`), Songket border accents, and a KL–London skyline transition.
- **02 — Our Journey (`JourneySection.tsx`)**: Alternating cream and midnight-navy editorial timeline covering 8 milestones (1998–2026) with blended heritage illustrations and twilight skyline backdrops.
- **03 — Vision, Mission & Values (`VisionSection.tsx`)**: Side-by-side Vision & Mission cards, 4 community commitments (*Connect*, *Support*, *Celebrate*, *Give back*), and Malaysian values (*Muhibbah*, *Gotong-royong*, *Hormat*).
- **04 — People & Community (`CommunitySection.tsx`)**: 8-member committee grid, community testimonials (*Voices*), and interactive *Get Involved* cards connected to the action modal.
- **05 — Festival Rantau 2027 (`FestivalSection.tsx`)**: Five curved editorial highlight cards (`640×420` WebP artwork paired with lightweight `5.5s` MP4 previews supporting hover-to-play on desktop and accessible tap-to-play controls on touch devices), direct card-to-schedule slot jumping, ticket tiers, and an accessible Day 1 / Day 2 programme schedule supporting `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard tab switching.
- **06 — Contact, Modal & Feedback (`FooterSection.tsx`, `ActionModal.tsx`)**: Compact top-aligned Wau & Bunga Raya closing banner across desktop, tablet, and mobile viewports, accessible dialog with focus trap (`Tab` / `Shift+Tab`), `Escape` close handling, body scroll lock, focus restoration, clipboard copy buttons with inline `Copied` indicators, and screen-reader toast notifications (`aria-live="polite"`).

## Project Structure

```text
rantau-uk/
├── index.html                  # Document metadata, Open Graph preview tags, and favicons
├── public/                     # Static favicons, Apple Touch Icon, and og-cover.jpg preview card
└── src/
    ├── App.tsx                 # Main page shell, navigation, modal, and toast state
    ├── main.tsx                # React root mount & stylesheet imports
    ├── assets/generated/       # Generated WebP artwork, portraits, and hover MP4 clips
    ├── components/             # Section, icon, modal, and animation components
    ├── data/content.json       # Structured site copy, timeline, people & festival data
    ├── hooks/useScrollReveal.ts# IntersectionObserver scroll-reveal hook
    └── styles/
        ├── global.css          # Core theme variables and base rules
        └── reference-match.css # Section layouts and responsive rules
```

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Installation & Local Development

```bash
npm install
npm run dev
```

Vite starts the local development server (default `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |

### Verification

```bash
npm run build
```
