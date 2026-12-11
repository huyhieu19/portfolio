# John — Software Engineer Portfolio

Personal portfolio website for **John**, a **Back-end Software Engineer** at [AvePoint](https://www.avepoint.com/) specializing in educational software management systems (including [NUS L3AP](https://l3ap.nus.edu.sg/)), full-stack retail/POS (**MStore**), and IoT automation (**Smart Agriculture**).

Built with **Astro 5** and **Tailwind CSS v4** for near-instant static loading, clean visual hierarchy, and smooth micro-interactions.

---

## Visual Preview

### Desktop View
![Portfolio Desktop Hero](docs/screenshots/desktop-hero.png)

### Full Page Showcase
![Portfolio Full Showcase](docs/screenshots/desktop-full.png)

### Mobile Responsive View
<img src="docs/screenshots/mobile-hero.png" alt="Portfolio Mobile View" width="360" />

---

## Key Features

- **Ultra-Fast Static Architecture:** Powered by **Astro 5** + **Tailwind CSS v4** (zero unnecessary client framework overhead).
- **Bilingual Support (`ENG / VI`):** Instant client-side language switching between English and Vietnamese with `localStorage` persistence.
- **Dual Theme (`Dark / Light`):** Deep-purple dark mode (`#11071F`) with radial glows and glassmorphism cards, plus a balanced light mode (`#F7F4FC`).
- **Dynamic Experience Counter:** Automatically calculates years of experience since 2022.
- **Real Projects Showcase:**
  - **MStore — Retail & POS System** (C# .NET Clean Architecture, PostgreSQL, React)
  - **NUS L3AP — Academic Portal** ([l3ap.nus.edu.sg](https://l3ap.nus.edu.sg/))
  - **Smart Agriculture & IoT Automation** ([Backend](https://github.com/huyhieu19/AgriculturalManagement) • [Mobile App](https://github.com/huyhieu19/AgriculturalManagement-MobileApp) • [IoT](https://github.com/huyhieu19/AgriculturalManagerment_IoT))
- **Production Docker Ready:** Multi-stage `node:22-alpine` → `nginx:1.27-alpine` build configured on port `9090` with `/healthz` healthcheck.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Astro 5 (Static Output) |
| Styling | Tailwind CSS v4 + Custom CSS Variables |
| Typography | Google Fonts (`Preahvihear`, `Plus Jakarta Sans`, `Poppins`) |
| Container | Docker + Nginx (`nginx:1.27-alpine`) |

---

## Project Structure

```text
├── public/
│   ├── assets/              # Project previews & avatar
│   └── favicon.svg          # Artistic J monogram icon
├── src/
│   ├── components/          # Navbar, Hero, ExperienceGrid, SkillsOrbit, FeaturedProjects, ContactFooter
│   ├── data/portfolio.ts    # Centralized ENG/VI content & project links
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro
│   └── styles/global.css    # Theme variables, glassmorphism, animations
├── Dockerfile
├── docker-compose.yml       # Exposed on port 9090
└── nginx.conf
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Type-check and build production bundle
npx astro check && npm run build
```

---

## Docker Deployment (Port `9090`)

Copy `.env.example` to `.env` if you want to customize `PORTFOLIO_PORT` (defaults to `9090`):

```bash
cp .env.example .env
docker compose up -d --build
```

- **App URL:** `http://localhost:9090`
- **Healthcheck:** `http://localhost:9090/healthz`

---

## Contact

- **Email:** [huyhieuit.work@gmail.com](mailto:huyhieuit.work@gmail.com)
- **GitHub:** [github.com/huyhieu19](https://github.com/huyhieu19)
