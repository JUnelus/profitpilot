# ProfitPilot — Money-Making App MVP

Plan revenue, test niches, generate referral links, and demo a simple task marketplace — all in one lightweight React app.

![cover](public/cover.png)

## ☑️ What this shows (portfolio-ready)

- **Monetization Planner**: interactive model for Ads, Affiliate, Subscriptions, and Marketplace take-rate.
- **State Persistence**: all inputs persist via a tiny `useLocalStorage` hook.
- **Accessible UI Primitives**: lightweight components + [Radix](https://www.radix-ui.com/) primitives (tabs, slider, switch).
- **Referral Lab**: generates a unique referral link and exports a JSON code (simulates referral program setup).
- **Task Marketplace (Demo)**: list of gigs with remote toggle and “take-rate” tie-in.
- **Clean Tailwind styling** (Tailwind v3) with a minimal component system.

---

## 🧠 Demo script (2 minutes)

1. **Set the scene (15s)**  
   “ProfitPilot is a small MVP that models revenue streams for a money-making app. You can tweak inputs and see monthly revenue update immediately.”

2. **Planner tour (60s)**
    - Adjust **eCPM** and **impressions/session** → watch **Ads** revenue change.
    - Switch to **Affiliate** → tweak CTR/CVR/Commission.
    - Switch to **Subscriptions** → change subscribers/price/churn.
    - Mention **Marketplace take-rate** and explain the simple GMV model.

3. **Persistence (15s)**  
   Refresh the page: “All my slider/input values persist — I built a tiny `useLocalStorage` hook.”

4. **Referral Lab (20s)**  
   Show the link + **Export Code** → “Easy to wire into a backend to track clicks/installs.”

5. **Marketplace (10s)**  
   Filter to remote / show “Apply” → tie back to take-rate.

6. **Wrap (10s)**  
   “It’s a clean, extensible MVP with a focus on modeling, UX polish, and solid structure.”

---

## 🏗️ Tech Stack

- **React 18** (Create React App)
- **Tailwind CSS v3** (utility-first styling)
- **Radix UI** (`@radix-ui/react-tabs`, `@radix-ui/react-slider`, `@radix-ui/react-switch`)
- **lucide-react** (icons)

---

## 🚀 Quickstart

```bash
# Node 20 recommended
npm install
npm start
# open http://localhost:3000
