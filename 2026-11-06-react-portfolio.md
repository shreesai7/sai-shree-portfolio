# React Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Sai Shree's portfolio as an editable, responsive React JSX application with a scroll animated education timeline and persistent dark/light themes.

**Architecture:** Use a small Vite React app. Put all portfolio copy and repeatable content in `src/data/portfolio.js`; render it through focused page components and use CSS custom properties for theme colors, responsive layouts, and reduced-motion support.

**Tech Stack:** React, Vite, CSS, JavaScript.

**Spec:** Approved portfolio design in the conversation and `/home/sai72/Downloads/SaiShreePortfolio/sai_shree_interactive_portfolio.html`.

## Global Constraints

- Content must be editable from one data module; do not bury personal copy in layout components.
- Support mobile, tablet, and laptop widths.
- Theme toggle persists preference in local storage.
- Timeline motion respects reduced-motion preferences and remains usable on touch screens.

## Review Focus

- Empty arrays in editable portfolio content must render without layout errors.
- Stored theme preference must initialize safely if local storage is unavailable.
- Reduced-motion preference must reveal timeline entries without requiring animation.
- Narrow viewport navigation and timeline must remain usable.
- Placeholder personal links and resume path must be visibly identified in the data module.

### Task 1: App foundation and content model

**Files:** `package.json`, `index.html`, `src/main.jsx`, `src/data/portfolio.js`, `public/images/portrait.jpg`

- [x] Set up Vite and React entry point.
- [x] Extract the supplied portrait image and move all repeatable/copy content into the data module.

### Task 2: Portfolio sections

**Files:** `src/App.jsx`, `src/components/*`, `src/styles.css`

- [x] Build navigation, hero, about, skills, projects, education timeline, certifications, contact, footer.
- [x] Add responsive menu, project filtering/detail dialog, theme persistence, scroll progress, and back-to-top.
- [x] Add scroll activated timeline reveal and CSS theme variables with reduced-motion fallback.

### Task 3: Verification

**Files:** all app files

- [x] Run the production build and address compilation errors.
- [x] Review the desktop browser preview; CSS includes tablet/mobile breakpoints and reduced-motion fallback.
