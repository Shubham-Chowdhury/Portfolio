<div align="center">

# SHUBHAM CHOWDHURY

### AI & ML Engineer Portfolio — Interactive WebGL Hero & Minimalist Dark Interface

[![Live Demo](https://img.shields.io/badge/Live-shubham--chowdhury.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://shubham-chowdhury.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![WebGL](https://img.shields.io/badge/WebGL-Shader_Hero-FFFFFF?style=for-the-badge&logo=webgl&logoColor=black)](#architecture)

*A dark-mode engineering portfolio built with React 19, TypeScript, Tailwind CSS v4, and a custom WebGL refractive glass torus shader.*

[Live Website](https://shubham-chowdhury.vercel.app/) · [Featured Projects](#featured-projects) · [Architecture](#architecture) · [Quick Start](#quick-start)

</div>

---

## Overview

This repository powers my personal engineering portfolio at **[shubham-chowdhury.vercel.app](https://shubham-chowdhury.vercel.app/)**. Designed with a monochrome, high-contrast aesthetic, it presents my academic background, algorithmic C++ foundation, and production-focused AI/ML and embedded systems work in a structured, scannable layout.

- **Interactive WebGL Hero**: Custom GLSL fragment/vertex shader rendering a refractive chromatic glass torus over bold display typography.
- **10-Line Architecture Narratives**: Expandable technical breakdowns for every featured project covering system goals, hardware/software boundaries, verification, and outcomes.
- **Single-Page Section Flow**: Smooth navigation across *About*, *Education*, *Tech Stack*, *DSA Journey*, *Projects*, *Achievements*, *CV Download*, and *Contact*.
- **Zero-Bloat Frontend**: Static React + Vite bundle deployed continuously on Vercel with custom `S` monogram SVG branding.

---

## Featured Projects

| Project | Domain | Core Stack | Repository |
| :--- | :--- | :--- | :--- |
| **SpeedSense AI** | Embedded AI & Computer Vision | Python, C++, YOLOv8, Raspberry Pi, ESP32, PlatformIO | [SpeedSense-EV](https://github.com/Shubham-Chowdhury/SpeedSense-EV) |
| **CallForRescue** | Agentic AI & Evacuation Intelligence | Python, FastAPI, React 19, TypeScript, Gemini API, MapLibre, SQLite | [CallForRescue](https://github.com/Shubham-Chowdhury/CallForRescue) |
| **Hydra** | Explainable Multi-Agent AI | Python, FastAPI, React 19, TypeScript, Tailwind CSS, NetworkX, ONNX | [Hydra](https://github.com/Shubham-Chowdhury/Hydra) |

---

## Architecture

```text
Portfolio-v2/
├── index.html                  # Entry point, Google Fonts (Inter, Outfit, JetBrains Mono), S-logo favicon
├── public/
│   ├── favicon.svg             # Minimalist dark-mode S monogram SVG
│   ├── Shubham-Chowdhury-CV.pdf# Downloadable resume
│   ├── certificates/           # Verified certification previews
│   └── projects/               # Project preview assets
└── src/
    ├── App.tsx                 # Main single-page composition
    ├── index.css               # Tailwind CSS v4 configuration & theme tokens
    └── components/
        ├── Hero.tsx            # Custom WebGL refractive torus canvas
        ├── Navbar.tsx          # Responsive pill navigation + mobile drawer + CV download
        ├── About.tsx           # Profile summary, academic metrics & focus pillars
        ├── Education.tsx       # Academic history & coursework progress
        ├── TechStack.tsx       # Categorized languages, frameworks, AI & embedded tools
        ├── DSAJourney.tsx      # 7-stage C++ algorithmic learning roadmap
        ├── Projects.tsx        # Accordion project cards with 10-line technical breakdowns
        ├── Achievements.tsx    # Certifications modal viewer & hackathon milestones
        └── Contact.tsx         # Direct email copy/send actions & social links
```

---

## Tech Stack

- **Core**: React 19, TypeScript, Vite 8
- **Styling & Motion**: Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, `lucide-react`, `react-icons`
- **Graphics**: Custom WebGL2 / WebGL shader pipeline (`Hero.tsx`)
- **Deployment**: Vercel (`main` branch auto-deploy)

---

## Quick Start

```powershell
# 1. Clone the repository
git clone https://github.com/Shubham-Chowdhury/Portfolio-v2.git
cd Portfolio-v2

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

### Production Build

```powershell
npm run build
npm run preview
```

---

<div align="center">

**[shubham-chowdhury.vercel.app](https://shubham-chowdhury.vercel.app/)** · **[LinkedIn](https://www.linkedin.com/in/shubham-141013-chowdhury/)** · **[GitHub](https://github.com/Shubham-Chowdhury)**

</div>
