# Dharshan G — AI/ML Engineer Portfolio

A custom, editorial-style personal portfolio website for **Dharshan G — AI/ML Engineer**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

Designed with creative maturity, intentional typography (Manrope + DM Sans + IBM Plex Mono), restrained champagne and charcoal accents, and authentic engineering case studies.

---

## 1. Visual & Typography System

- **Color Palette (Strictly Preserved):**
  - Primary Background: `#171717`
  - Secondary Background: `#20201E`
  - Elevated Surface: `#282724`
  - Primary Text: `#F3F0E9`
  - Secondary Text: `#B8B3A9`
  - Muted Text: `#88847C`
  - Champagne Accent: `#C6B58F`
  - Muted Taupe: `#A69B87`
  - Subtle Borders: `rgba(243, 240, 233, 0.10)`
- **Typography:**
  - Display & Headings: **Manrope** (500–700 weights)
  - Body & Content: **DM Sans** (400–500 weights)
  - Technical Micro-Labels: **IBM Plex Mono** (used sparingly)

---

## 2. Multi-Page Architecture

Unlike single-page dashboard templates, the site is organized into focused, dedicated routes:

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Editorial introduction, headline, engineering focus, featured projects, tenets |
| `/projects` | **Projects** | Curated catalog with category filtering and varied asymmetric layouts |
| `/projects/[slug]` | **Case Studies** | Reusable 10-part architectural deep-dives for each system |
| `/expertise` | **Expertise** | 6 technical groups distinguishing *Applied in Projects* from *Familiar / Studied* |
| `/about` | **About** | Professional introduction, verified Airkrit India internship, Alliance Univ education, and certifications |
| `/contact` | **Contact** | LinkedIn, GitHub, Bengaluru location, and central editable email configuration |
| `/writing` | **Journal** | Technical writing on retrieval failures, agent cycles, and evals |
| `/experiments` | **Lab** | Empirical benchmarks (ColPali, SLM distillation, semantic caching) |

---

## 3. Verified Experience & Credentials (Zero Fabrication)

- **Professional Experience:**
  - `Data Analyst Intern — Airkrit India`: Python and SQL analysis, automated reporting summaries, and operational visibility.
- **Education:**
  - `B.Tech Computer Science (AI/ML) — Alliance University` (CGPA: 8.1).
- **Certifications:**
  - Microsoft Certified: Azure AI Fundamentals (AI-900).
  - Oracle Cloud Infrastructure AI Foundations Associate.
- **Featured Implementations:**
  1. *End-to-End RAG Document Intelligence*
  2. *Intelligent Document Processing Platform*
  3. *PRAMAAN — Agentic AI Legal Research Assistant*

---

## 4. Central Email Configuration

No hardcoded or guessed email is exposed across the website.

To configure your live email address:
1. Open `src/data/siteConfig.ts`
2. Update the `email` property with your actual address
3. Set `hasConfiguredEmail: true`

---

## 5. Development & Build Commands

```bash
# Start development server
npm run dev

# Run TypeScript compiler verification
npx tsc --noEmit

# Compile production build
npm run build

# Start production server
npm run start
```
