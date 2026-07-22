# Umme Hani — Portfolio

A VS Code IDE–themed developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Stack

- **React 18 + TypeScript** — component structure
- **Vite** — dev server / bundler
- **Tailwind CSS** — styling, colors sourced from CSS variables so themes can swap live
- **lucide-react** — icons for the tech stack grid, UI chrome, and theme switcher

## Features

- **Clickable file explorer & outline** — click any file in the sidebar (or any item in
  OUTLINE) and the main content smooth-scrolls to that section, with the active file
  highlighted like an open tab in VS Code.
- **Theme switcher** — top-right of the title bar. Three themes: **Dark** (VS Code Dark),
  **Light**, and **Sofia** (a warm cream/rose-gold theme). Selection persists in
  `localStorage`.
- **Contact & Socials card** — in the right panel, with email + social links.
  **Update `src/data/contact.ts` with your real links before deploying** — it currently
  contains placeholder values.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    TitleBar.tsx          VS Code-style title bar with tab and theme selector
    ThemeSwitcher.tsx     Dark / Light / Sofia dropdown
    ActivityBar.tsx       Left icon rail
    ExplorerSidebar.tsx   Clickable file tree + outline panel (drives navigation)
    Hero.tsx              Name, tagline, CTA buttons, avatar illustration
    TechStack.tsx         Tech stack icon grid
    Experience.tsx        Experience timeline cards
    Education.tsx         Education card
    Achievements.tsx      Certifications grid
    ProjectCard.tsx        Featured projects grid
    AboutCard.tsx          About Me stats + code snippet card
    ContactCard.tsx        Contact & social links panel
    ActivityHeatmap.tsx    GitHub-style contribution heatmap
    Terminal.tsx           Terminal panel with skills output
    StatusBar.tsx          Bottom VS Code status bar
  data/
    techStack.ts          Tech stack content (edit this to update the grid)
    projects.ts            Project content (edit this to update the cards)
    contact.ts             Email + social links — replace placeholders here
  ThemeContext.tsx        Theme state (dark/light/sofia) + localStorage persistence
  App.tsx                 Composes the full layout, section refs, scroll navigation
  main.tsx                 React entry point
  styles.css               Tailwind directives, theme CSS variables, custom classes
```

## Customizing content

- **Tech stack tiles**: edit `src/data/techStack.ts`
- **Projects**: edit `src/data/projects.ts`
- **Contact & socials**: edit `src/data/contact.ts` (currently placeholder values)
- **Name / tagline / CTA text**: edit `src/components/Hero.tsx`
- **About Me stats and bio**: edit `src/components/AboutCard.tsx`
- **Experience / Education / Achievements**: edit the arrays at the top of
  `src/components/Experience.tsx`, `Education.tsx`, `Achievements.tsx`
- **Resume download link**: wire up the "Download Resume" button in `Hero.tsx` to your actual resume file/URL
- **Theme colors**: edit the CSS variables under `[data-theme='dark']`, `[data-theme='light']`,
  and `[data-theme='sofia']` in `src/styles.css`
- **Adding a new theme**: add a value to the `Theme` type in `src/ThemeContext.tsx`, add an
  entry to `options` in `src/components/ThemeSwitcher.tsx`, and define its variables in
  `src/styles.css`
