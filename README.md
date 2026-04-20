# ProfitPilot — Money-Making App MVP

Plan revenue, test niches, generate referral links, and demo a simple task marketplace — all in one lightweight React app.

![cover](public/cover.png)

## ☑️ What this shows (portfolio-ready)

- **Monetization Planner**: interactive model for Ads, Affiliate, Subscriptions, and Marketplace take-rate.
- **State Persistence**: all inputs persist via a tiny `useLocalStorage` hook.
- **Accessible UI Primitives**: lightweight components + [Radix](https://www.radix-ui.com/) primitives (tabs, slider, switch) with full dark mode support.
- **Referral Lab**: generates a unique referral link with copy-to-clipboard and exports a JSON code.
- **Task Marketplace (Demo)**: list of gigs with remote toggle and "take-rate" tie-in.
- **Clean Tailwind styling** (Tailwind v3) with a minimal component system.
- **Production Architecture**: Error boundaries, code splitting with React. Lazy, loading skeletons, and modular feature folders.
- **Accessibility**: Skip-to-content link, ARIA labels, focus-visible rings, semantic landmarks.
- **Dark Mode**: Full dark/light theme toggle with localStorage persistence.

---

## 📁 Project Structure

```
src/
├── components/           # Shared UI components
│   ├── ui/               # Primitive components (Button, Card, Input, Slider, Switch, Tabs)
│   ├── ErrorBoundary.jsx # Error boundary wrapper
│   ├── LabeledSlider.jsx # Slider with label + number input
│   ├── LoadingSkeleton.jsx # Suspense fallback skeleton
│   └── Metric.jsx        # Revenue metric display card
├── data/
│   └── constants.js      # Static data (tasks, niche ideas)
├── features/             # Feature modules (one folder per feature)
│   ├── NicheIdeas/
│   ├── ReferralLab/
│   ├── RevenuePlanner/
│   └── ThemeToggle/
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   └── format.js         # Currency & percentage formatters
├── App.js                # Root layout with lazy loading + error boundaries
├── index.js
└── index.css
```

---

## 🧠 Demo script (2 minutes)

1. **Set the scene (15 s)**  
   "ProfitPilot is a small MVP that models revenue streams for a money-making app. You can tweak inputs and see the monthly revenue update immediately."

2. **Planner tour (60s)**
    - Adjust **eCPM** and **impressions/session** → watch **Ads** revenue change.
    - Switch to **Affiliate** → tweak CTR/CVR/Commission.
    - Switch to **Subscriptions** → change subscribers/price/churn.
    - Mention **Marketplace take-rate** and explain the simple GMV model.

3. **Persistence (15 s)**  
   Refresh the page: "All my slider/input values persist — I built a tiny `useLocalStorage` hook."

4. **Dark Mode (10s)**  
   Toggle dark mode → "Full dark theme with smooth transitions."

5. **Referral Lab (20s)**  
   Show the link + **Copy** + **Export Code** → "Easy to wire into a backend to track clicks/installs."

6. **Marketplace (10s)**  
   Filter to remote / show "Apply" → tie back to take-rate.

7. **Wrap (10s)**  
   "Production-grade architecture: error boundaries, code splitting, accessibility, dark mode, and tests."

---

## 🏗️ Tech Stack

- **React 19** (Create React App)
- **Tailwind CSS v3** (utility-first styling with dark mode)
- **Radix UI** (`@radix-ui/react-tabs`, `@radix-ui/react-slider`, `@radix-ui/react-switch`)
- **lucide-react** (icons)
- **class-variance-authority** + **clsx** + **tailwind-merge** (component variants)

---

## 🚀 Quickstart

```bash
# Node 20 recommended
cp .env.example .env
npm install
npm start
# open http://localhost:3000
```

## 🧪 Testing

```bash
npm test              # watch mode
npm run test:ci       # CI mode with coverage
```

## 📦 Production Build

```bash
npm run build
# Outputs to build/ — deploy to Vercel, Netlify, or any static host
```
