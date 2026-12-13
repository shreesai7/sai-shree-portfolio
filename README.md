# Sai Shree Portfolio

React portfolio built with Vite.

## Run locally

```bash
npm install
npm run dev
```

## Personalize

Edit `src/data/portfolio.js` to change the name, roles, intro, buttons, links, about text, skills, project cards, education, experience, certificates, and contact details. Add or replace the portrait at `public/images/portrait.jpg`. Put the resume at `public/resume.pdf` or change its path in the data file.

Education milestones are in the `education` array. Each entry supports `period`, `title`, `institution`, `status`, `description`, and `highlights`. The experience timeline uses the same shape, with highlights optional. Course certificate URLs are set in each certification’s `certificateUrl` property. Add live project addresses to each project’s `demoUrl` property.

The dark/light theme preference is saved in browser local storage. Layout breakpoints and reduced-motion handling are in `src/styles.css`.
