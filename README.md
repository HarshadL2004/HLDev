<h1 align="center">MY PORTFOLIO</h1>

<!-- <p align="center">
  Developer portfolio showcasing full-stack projects, AI tools, and QA automation.
</p> -->

<p align="center">
  <a href="https://github.com/HarshadL2004">
    <img src="https://img.shields.io/badge/GitHub-Harshad--Lohakare-7c3aed?style=flat-square&logo=github&logoColor=white" alt="GitHub">
  </a>
</p>

---

## Overview

A responsive, single-page portfolio built with React. It brings together an introduction, skills, selected projects, downloadable resumes, and a contact form in a polished interface with light and dark themes.

## Highlights

- Responsive layout with animated section transitions
- Light and dark themes, with the selection saved in the browser
- Filterable project and skill collections
- Python Developer and Python Tester resume downloads
- Contact form integration available through EmailJS

## Run locally

Use Node.js 18 or newer and npm.

```bash
cd frontend
npm ci
npm start
```

The development server opens at [http://localhost:3000](http://localhost:3000).

## Project layout

```text
frontend/
├── public/                 Static files and resume PDFs
└── src/
    ├── components/         Portfolio sections and navigation
    ├── data/                Portfolio content
    ├── styles/              Component styles
    └── App.js               Application entry point
```

## Checks and production build

Run the test suite:

```bash
cd frontend
npm test -- --watchAll=false
```

Create an optimized production build:

```bash
npm run build
```

The generated site is written to `frontend/build/`.

## Built with

React · Framer Motion · EmailJS · CSS


