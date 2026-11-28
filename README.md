# YRCHealthConnect

A modern, responsive **Health Awareness and Education Website** built for a college **Youth Red Cross (YRC)** project.

## Features

- **7 Core Health Modules**: Mental Health, Blood Donation, Diabetes Awareness, Anemia Awareness, Nutrition & Healthy Lifestyle, Hygiene & Infection Prevention, and Organ Donation.
- **Interactive Learning Hub (`/learn`)**:
  - Topic-filterable Health Knowledge Quiz with immediate explanations and source citations.
  - Interactive Myth vs. Fact cards.
  - Daily Preventive Health Habit Checklist.
  - Privacy-first `sessionStorage` progress tracking (no personal data collected).
- **Health & Lifestyle Guide (`/lifestyle`)**: Practical guidance on balanced nutrition, physical activity, sleep, hydration, and personal hygiene.
- **Verified Resources & Helplines (`/resources`)**: India-specific confidential helplines (iCall, Vandrevala Foundation, KIRAN, Emergency 112), national blood/organ registries (e-RaktKosh, NOTTO), and WHO/CDC/MoHFW portals.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v3
- React Router v6
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

This repository includes `vercel.json` with SPA rewrite rules so all React Router routes resolve cleanly on refresh.

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Deploy.
