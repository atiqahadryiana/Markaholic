<div align="center">

# 📝 Markaholic

### Academic report & rubric assessment workspace

Upload a report with its rubric, inspect criterion-by-criterion feedback<br>and track improvements with a touch-friendly revision checklist

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge)

<img src="https://open-sdg.org/sdg-translations/assets/img/goals/en/4.png" width="60" alt="SDG 4: Quality Education">

<br>

[Features](#-features) · [Quick Start](#-getting-started) · [Testing](#-responsive-testing) · [Structure](#-project-structure) · [Privacy](#-privacy--preview-mode)

</div>

---

## ✨ Features

| | Feature | Highlights |
|:-:|---|---|
| 📱 | **Mobile-first design** | 7 screen tiers from `320px` to `1920px+`, no horizontal scrolling, White Grid Nude background |
| 🧭 | **Smart navigation** | Grouped desktop pill bar with primary CTA; animated drawer with link descriptions below `1024px` |
| 📤 | **Dual document upload** | Report and Rubric cards, drag-and-drop, native mobile pickers, filename wrapping, sample loader |
| 📊 | **Assessment dashboard** | Collapsible sidebar, KPI grid, bar and radar charts, criteria accordions, persistent checklist |
| 🗂️ | **History & rubric guide** | Tables become stacked cards below `1024px`, with search, filters and a weight chart |
| 🔒 | **Privacy note** | Plain-language overview at `/privacy` |
| ♿ | **Accessibility** | Fluid `clamp()` type, WCAG AA contrast, keyboard navigation, skip link, `:focus-visible`, reduced motion, ≥44px touch targets |

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 6 |
| Routing | React Router v6 |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Custom CSS design tokens (`clamp()`, Grid, Flexbox) |
| Testing | Playwright (`playwright-core` with local Chrome) |

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ (tested on Node 24) and npm.

```powershell
npm install          # install dependencies
npm run dev          # start the development server
npm run build        # production build
npm run preview      # preview the build
```

---

## 🧪 Responsive Testing

```powershell
npm run test:responsive
```

The suite verifies all 5 routes at `320`, `375`, `430`, `768`, `1024`, `1440` and `1920px`, checking for:

- Horizontal and header overflow
- Interactive touch targets of at least 44px
- Mobile drawer expansion
- Table-to-card conversion below `1024px`

<details>
<summary><b>Responsive breakpoints</b></summary>

| Tier | Width |
|---|---:|
| Small mobile | 320px – 374px |
| Standard mobile | 375px – 480px |
| Large mobile | 481px – 767px |
| Tablet | 768px – 1023px |
| Small laptop | 1024px – 1279px |
| Desktop | 1280px – 1535px |
| Large desktop | 1536px+ |

</details>

---

## 🗂 Project Structure

<details>
<summary><b>Click to expand</b></summary>

```text
Markaholic/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.tsx          # Footer with Privacy Note, GitHub & LinkedIn links
│   │   ├── Layout.tsx          # Shared shell with skip link, header & footer
│   │   └── Navbar.tsx          # Desktop pill nav & animated mobile drawer
│   ├── context/
│   │   └── AssessmentContext.tsx  # State & localStorage persistence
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

</details>

---

## 🔒 Privacy & Preview Mode

> [!IMPORTANT]
> Markaholic currently runs in **local preview mode**. Uploaded reports and rubrics are read inside your browser to generate preview assessments, and saved scores and checklist states are stored in `localStorage`. No files are sent to an external server.

---

## 📄 License

© 2026 Markaholic. All rights reserved.

<div align="center">

# 📝 Markaholic

### Academic report & rubric assessment workspace

Upload a report with its rubric, inspect criterion-by-criterion feedback<br>and track improvements with a touch-friendly revision checklist

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge)

<img src="https://open-sdg.org/sdg-translations/assets/img/goals/en/4.png" width="60" alt="SDG 4: Quality Education">

<br>

[Features](#-features) · [Quick Start](#-getting-started) · [Testing](#-responsive-testing) · [Structure](#-project-structure) · [Privacy](#-privacy--preview-mode)

</div>

---

## ✨ Features

| | Feature | Highlights |
|:-:|---|---|
| 📱 | **Mobile-first design** | 7 screen tiers from `320px` to `1920px+`, no horizontal scrolling, White Grid Nude background |
| 🧭 | **Smart navigation** | Grouped desktop pill bar with primary CTA; animated drawer with link descriptions below `1024px` |
| 📤 | **Dual document upload** | Report and Rubric cards, drag-and-drop, native mobile pickers, filename wrapping, sample loader |
| 📊 | **Assessment dashboard** | Collapsible sidebar, KPI grid, bar and radar charts, criteria accordions, persistent checklist |
| 🗂️ | **History & rubric guide** | Tables become stacked cards below `1024px`, with search, filters and a weight chart |
| 🔒 | **Privacy note** | Plain-language overview at `/privacy` |
| ♿ | **Accessibility** | Fluid `clamp()` type, WCAG AA contrast, keyboard navigation, skip link, `:focus-visible`, reduced motion, ≥44px touch targets |

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 6 |
| Routing | React Router v6 |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Custom CSS design tokens (`clamp()`, Grid, Flexbox) |
| Testing | Playwright (`playwright-core` with local Chrome) |

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ (tested on Node 24) and npm.

```powershell
npm install          # install dependencies
npm run dev          # start the development server
npm run build        # production build
npm run preview      # preview the build
```

---

## 🧪 Responsive Testing

```powershell
npm run test:responsive
```

The suite verifies all 5 routes at `320`, `375`, `430`, `768`, `1024`, `1440` and `1920px`, checking for:

- Horizontal and header overflow
- Interactive touch targets of at least 44px
- Mobile drawer expansion
- Table-to-card conversion below `1024px`

<details>
<summary><b>Responsive breakpoints</b></summary>

| Tier | Width |
|---|---:|
| Small mobile | 320px – 374px |
| Standard mobile | 375px – 480px |
| Large mobile | 481px – 767px |
| Tablet | 768px – 1023px |
| Small laptop | 1024px – 1279px |
| Desktop | 1280px – 1535px |
| Large desktop | 1536px+ |

</details>

---

## 🗂 Project Structure

<details>
<summary><b>Click to expand</b></summary>

```text
Markaholic/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.tsx          # Footer with Privacy Note, GitHub & LinkedIn links
│   │   ├── Layout.tsx          # Shared shell with skip link, header & footer
│   │   └── Navbar.tsx          # Desktop pill nav & animated mobile drawer
│   ├── context/
│   │   └── AssessmentContext.tsx  # State & localStorage persistence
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

</details>

---

## 🔒 Privacy & Preview Mode

> [!IMPORTANT]
> Markaholic currently runs in **local preview mode**. Uploaded reports and rubrics are read inside your browser to generate preview assessments, and saved scores and checklist states are stored in `localStorage`. No files are sent to an external server.

---

## 📄 License

© 2026 Markaholic. All rights reserved.