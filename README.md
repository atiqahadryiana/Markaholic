# Markaholic

**Markaholic** is a mobile-first, fully responsive academic report and rubric assessment workspace built with React, TypeScript, and Vite. Upload a report alongside its grading rubric, inspect structured criterion-by-criterion feedback with responsive charts, and track improvements with a touch-friendly revision checklist.

---

## Features

- **Mobile-First Responsive Design** — Intentional layouts across all 7 screen tiers (`320px` to `1920px+`) with zero horizontal scrolling and a subtle **White Grid Nude** background.
- **Smart Navigation** — Grouped desktop pill bar with icons and a primary CTA; smooth animated expandable drawer with link descriptions on mobile and tablet (`<1024px`).
- **Dual Document Upload** — Side-by-side Report and Rubric upload cards on tablet/desktop, stacked cards on mobile. Supports drag-and-drop, native mobile file pickers, long filename wrapping, and a one-click sample loader.
- **Interactive Assessment Dashboard** — Collapsible desktop sidebar, compact mobile section pills, KPI summary grid, responsive Recharts bar and radar charts, expandable rubric criteria accordions, and a session-only revision checklist.
- **Responsive History & Rubric Guide** — Wide data tables on desktop (`1024px+`) automatically convert into stacked cards on mobile and tablet, paired with search/filter controls and a weight-distribution chart.
- **Privacy Note (`/privacy`)** — Plain-language overview of how uploaded files stay local inside your browser in preview mode.
- **Accessible by Default** — Fluid `clamp()` typography, WCAG AA contrast, keyboard navigation, skip link, `:focus-visible` states, reduced-motion support, and ≥44px minimum touch targets.

---

## Responsive Breakpoints

| Tier | Width |
|---|---:|
| Small mobile | 320px – 374px |
| Standard mobile | 375px – 480px |
| Large mobile | 481px – 767px |
| Tablet | 768px – 1023px |
| Small laptop | 1024px – 1279px |
| Desktop | 1280px – 1535px |
| Large desktop | 1536px+ |

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Routing:** React Router v6
- **Charts:** Recharts
- **Icons:** Lucide React
- **Styling:** Custom CSS design tokens (`clamp()`, CSS Grid, Flexbox)
- **Responsive Testing:** Playwright (`playwright-core` using local Chrome)

---

## Getting Started

### Prerequisites

- Node.js 18+ (tested on Node 24)
- npm

### Installation

```powershell
npm install
```

### Development Server

```powershell
npm run dev
```

### Production Build

```powershell
npm run build
npm run preview
```

### Automated Responsive Tests

Verify all 5 routes across 7 viewport widths (`320px`, `375px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`):

```powershell
npm run test:responsive
```

The suite checks for horizontal overflow, header overflow, ≥44px interactive touch targets, mobile drawer expansion, and table-to-card conversion below `1024px`.

---

## Project Structure

```text
Markholic/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.tsx          # Footer with Privacy Note, GitHub & LinkedIn links
│   │   ├── Layout.tsx          # Shared shell with skip link, header & footer
│   │   └── Navbar.tsx          # Desktop pill nav & animated mobile drawer
│   ├── context/
│   │   └── AssessmentContext.tsx  # In-memory session state (no history saved)
│   ├── data/
│   │   └── assessments.ts      # Types, grading helpers & sample assessments
│   ├── pages/
│   │   ├── DashboardPage.tsx   # KPIs, charts, rubric accordions & checklist
│   │   ├── HistoryPage.tsx     # Search/filter table <-> stacked cards
│   │   ├── LandingPage.tsx     # Hero preview, features & workflow
│   │   ├── PrivacyPage.tsx     # Local data & preview-mode privacy note
│   │   ├── RubricGuidePage.tsx # Rubric weights & descriptor reference
│   │   └── UploadPage.tsx      # Dual document intake workspace
│   ├── styles/
│   │   ├── layout.css          # Responsive component & page layouts
│   │   └── tokens.css          # White Grid Nude tokens & fluid typography
│   ├── utils/
│   │   └── analyzer.ts         # Local browser preview assessment generator
│   ├── App.tsx                 # Route definitions
│   └── main.tsx                # App entry point
├── tests/
│   └── responsive.spec.mjs     # Playwright responsive viewport suite
├── index.html
├── package.json
└── vite.config.ts
```

---

## Privacy & Preview Mode

Markaholic currently runs in **local preview mode**. Uploaded reports and rubrics are read inside your browser to generate preview assessments, and **no history is saved** (`localStorage` is not used — data clears when you refresh or close the tab). No files are sent to an external server.

---

## License

© 2026 Markaholic. All rights reserved.
