# Akhil Gangan — Developer Portfolio

Personal portfolio built with **React 19**, **Vite 8** and **Tailwind CSS 4**.

## Requirements

- Node.js **24.22.1** (see `.nvmrc`; Vite needs Node 20.19+ or 22.12+)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: configure the contact form
npm run dev                  # http://localhost:3000
```

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server (also `npm start`) |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the production build locally   |

## Environment variables

| Variable                     | Purpose                                                                 |
| ---------------------------- | ----------------------------------------------------------------------- |
| `VITE_CONTACT_FORM_ENDPOINT` | Form backend URL (e.g. Getform). If unset, the form opens a `mailto:` link. |

`VITE_` variables are embedded in the client bundle, so only put public endpoints there — never secrets.
Set the same variable in your hosting provider (Netlify, Vercel, …) before deploying.

## Project structure

```
index.html              Vite entry HTML (meta tags, fonts)
public/                 Static files served as-is (favicon, manifest, robots.txt)
src/
  main.jsx              React root
  App.jsx               Page layout and section order
  index.css             Tailwind import, theme tokens, shared utilities
  data/portfolio.js     All content: profile, skills, experience, projects, education…
  hooks/                useInView (scroll reveal), useActiveSection (nav highlight)
  components/           One component per section + ui/ building blocks
  assets/               Profile image and other images
public/certificates/    Certificate PDFs linked from the Education section
public/favicon.svg      AG monogram (same mark as src/components/ui/Logo.jsx)
```

Light/dark theme: colours are CSS variables in `src/index.css` (`:root` and `.dark`).
The choice is saved in `localStorage` and applied before first paint by a script in `index.html`.

To update content, edit `src/data/portfolio.js` — the components only render that data.
