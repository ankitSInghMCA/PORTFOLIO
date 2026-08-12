# Ankit Singh — Portfolio

A modern, premium personal portfolio built with React.js and Tailwind CSS.

## Stack

- React.js (Vite)
- Tailwind CSS v4
- lucide-react / react-icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```text
src/
├── components/   # Navbar, Hero, About, Experience, Skills, Projects, Education, Contact, Footer, Reveal
├── data/         # portfolioData.js — all CV-sourced content
├── hooks/        # useScrollReveal.js
├── App.jsx
├── main.jsx
└── index.css
```

All personal, experience, education, skills, and project content lives in `src/data/portfolioData.js` — update that file to change site content.
