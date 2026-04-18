# fivedata.nl Portfolio — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy the fivedata.nl consulting portfolio as a static Astro site with dark-green styling, three project sections, EN/NL language toggle, and a contact form (UI only).

**Architecture:** Single Astro page assembled from focused components. All translations live in flat JSON files (`en.json`, `nl.json`) and are bundled into the page; a small client-side script swaps text on language toggle. Static output goes to `dist/` which is committed to git for cPanel deployment.

**Tech Stack:** Astro (static), Tailwind CSS, TypeScript, Vitest (unit tests for i18n and data), cPanel Git Version Control

---

## File Map

```
fivedata/
├── src/
│   ├── components/
│   │   ├── Nav.astro              # Sticky nav: logo, anchors, EN/NL toggle
│   │   ├── Hero.astro             # Full-viewport hero
│   │   ├── ProjectSection.astro  # Full-bleed project wrapper (dot grid + overlay)
│   │   ├── TechStackCard.astro   # Pipeline diagram + tech badge pills
│   │   ├── DataStoryCard.astro   # Input → Output → Result blocks
│   │   ├── About.astro           # Avatar, bio, skills, availability
│   │   └── Contact.astro         # Links + contact form (UI only)
│   ├── i18n/
│   │   ├── en.json               # All English strings (nav, hero, projects, about, contact)
│   │   ├── nl.json               # Dutch translations (same keys)
│   │   └── utils.ts              # t(key, translations) lookup — pure function
│   ├── data/
│   │   └── projects.ts           # Project structural data (pipeline, badges, IDs)
│   ├── layouts/
│   │   └── Base.astro            # HTML shell + global CSS + i18n client script
│   └── pages/
│       └── index.astro           # Assembles all components
├── src/i18n/utils.test.ts        # Vitest: t() function
├── src/data/projects.test.ts     # Vitest: project data shape validation
├── public/
│   └── avatar/
│       └── me.jpg                # Provided by user — place before Task 10
├── astro.config.mjs
├── tailwind.config.mjs
├── vitest.config.ts
├── tsconfig.json
├── package.json
├── .gitignore                    # node_modules, .astro — NOT dist/
└── .cpanel.yml                   # Deploy: copy dist/* to public_html
```

---

## Task 1: Scaffold project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tailwind.config.mjs`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `.gitignore`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "fivedata",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "test": "vitest run",
    "check": "astro check"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install astro @astrojs/tailwind tailwindcss
npm install -D vitest @astrojs/check typescript
```

- [ ] **Step 3: Create astro.config.mjs**

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  integrations: [tailwind()],
});
```

- [ ] **Step 4: Create tailwind.config.mjs**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

- [ ] **Step 5: Create tsconfig.json**

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": "."
  }
}
```

- [ ] **Step 6: Create vitest.config.ts**

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
  },
});
```

- [ ] **Step 7: Create .gitignore**

```
node_modules/
.astro/
# dist/ is intentionally NOT ignored — committed for cPanel deployment
```

- [ ] **Step 8: Create minimal src/pages/index.astro to verify dev server**

```astro
---
---
<html><body><h1>fivedata</h1></body></html>
```

- [ ] **Step 9: Verify dev server starts**

Run: `npm run dev`
Expected: Server starts at `http://localhost:4321` with no errors.

- [ ] **Step 10: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tailwind.config.mjs tsconfig.json vitest.config.ts .gitignore src/pages/index.astro
git commit -m "chore: scaffold Astro project with Tailwind and Vitest"
```

---

## Task 2: i18n utility + translation files

**Files:**
- Create: `src/i18n/utils.ts`
- Create: `src/i18n/utils.test.ts`
- Create: `src/i18n/en.json`
- Create: `src/i18n/nl.json`

- [ ] **Step 1: Write failing tests**

`src/i18n/utils.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { t } from './utils';

describe('t()', () => {
  const en = { 'nav.projects': 'Projects', 'hero.tagline': 'Data decisions.' };
  const nl = { 'nav.projects': 'Projecten', 'hero.tagline': 'Data beslissingen.' };

  it('returns the translation for the given language', () => {
    expect(t('nav.projects', en)).toBe('Projects');
    expect(t('nav.projects', nl)).toBe('Projecten');
  });

  it('returns the key when translation is missing', () => {
    expect(t('missing.key', en)).toBe('missing.key');
  });

  it('handles empty translations object', () => {
    expect(t('any.key', {})).toBe('any.key');
  });
});
```

- [ ] **Step 2: Run tests — verify they fail**

Run: `npm test`
Expected: FAIL — `Cannot find module './utils'`

- [ ] **Step 3: Implement utils.ts**

`src/i18n/utils.ts`:
```ts
export function t(key: string, translations: Record<string, string>): string {
  return translations[key] ?? key;
}
```

- [ ] **Step 4: Run tests — verify they pass**

Run: `npm test`
Expected: 3 tests PASS

- [ ] **Step 5: Create en.json**

`src/i18n/en.json`:
```json
{
  "nav.projects": "Projects",
  "nav.about": "About",
  "hero.role": "Data & AI Consultant",
  "hero.tagline": "Building data systems that turn raw data into decisions.",
  "hero.cta.projects": "View projects",
  "hero.cta.contact": "Contact",
  "section.techstack": "Tech stack",
  "section.datastory": "Data story",
  "section.input": "Input",
  "section.output": "Output",
  "section.result": "Result",
  "about.title": "About",
  "about.bio": "Data & AI consultant based in the Netherlands, specialising in Azure data warehousing, machine learning, and open-source data stacks. I help organisations turn complex, fragmented data into reliable systems that inform decisions.",
  "about.skills.label": "Skills",
  "about.availability": "Available for projects",
  "contact.title": "Get in touch",
  "contact.subtitle": "Have a project in mind? Let's talk.",
  "contact.form.name": "Name",
  "contact.form.email": "Email",
  "contact.form.message": "Message",
  "contact.form.send": "Send message",
  "project.azure-dwh.title": "Azure Data Warehousing",
  "project.azure-dwh.description": "Enterprise data warehouse on Azure integrating 50+ source systems.",
  "project.azure-dwh.input": "50+ heterogeneous source systems (ERP, CRM, flat files)",
  "project.azure-dwh.output": "Single governed DWH with self-service Power BI reports",
  "project.azure-dwh.result": "Reporting time cut from days to minutes",
  "project.churn-nlp.title": "Churn & NLP (AI / ML)",
  "project.churn-nlp.description": "ML models for customer churn prediction and NLP text classification.",
  "project.churn-nlp.input": "Customer transaction history + unstructured support tickets",
  "project.churn-nlp.output": "Churn probability scores + text category labels",
  "project.churn-nlp.result": "Placeholder — update with real metric",
  "project.oss-stack.title": "OSS Data Stack & Web Backend",
  "project.oss-stack.description": "End-to-end pipeline from raw API data to full-text search powering a production web app.",
  "project.oss-stack.input": "Raw JSON from 3 external APIs — inconsistent schemas, daily updates",
  "project.oss-stack.output": "Normalised, indexed documents in Elasticsearch",
  "project.oss-stack.result": "Placeholder — update with real metric"
}
```

- [ ] **Step 6: Create nl.json**

`src/i18n/nl.json`:
```json
{
  "nav.projects": "Projecten",
  "nav.about": "Over mij",
  "hero.role": "Data & AI Consultant",
  "hero.tagline": "Datasystemen bouwen die ruwe data omzetten in beslissingen.",
  "hero.cta.projects": "Bekijk projecten",
  "hero.cta.contact": "Contact",
  "section.techstack": "Tech stack",
  "section.datastory": "Data verhaal",
  "section.input": "Invoer",
  "section.output": "Uitvoer",
  "section.result": "Resultaat",
  "about.title": "Over mij",
  "about.bio": "Data & AI consultant gevestigd in Nederland, gespecialiseerd in Azure datawarehousing, machine learning en open-source dataplatformen. Ik help organisaties complexe, gefragmenteerde data om te zetten in betrouwbare systemen.",
  "about.skills.label": "Vaardigheden",
  "about.availability": "Beschikbaar voor projecten",
  "contact.title": "Neem contact op",
  "contact.subtitle": "Heb je een project in gedachten? Laten we praten.",
  "contact.form.name": "Naam",
  "contact.form.email": "E-mail",
  "contact.form.message": "Bericht",
  "contact.form.send": "Verstuur bericht",
  "project.azure-dwh.title": "Azure Data Warehousing",
  "project.azure-dwh.description": "Enterprise datawarehouse op Azure met 50+ bronsystemen.",
  "project.azure-dwh.input": "50+ heterogene bronsystemen (ERP, CRM, platte bestanden)",
  "project.azure-dwh.output": "Centraal datawarehouse met zelfservice Power BI-rapporten",
  "project.azure-dwh.result": "Rapportagetijd teruggebracht van dagen naar minuten",
  "project.churn-nlp.title": "Churn & NLP (AI / ML)",
  "project.churn-nlp.description": "ML-modellen voor klantverloopvoorspelling en NLP-tekstclassificatie.",
  "project.churn-nlp.input": "Transactiehistorie + ongestructureerde supporttickets",
  "project.churn-nlp.output": "Churn-kansscores + tekstcategorieën",
  "project.churn-nlp.result": "Placeholder — vul echte metric in",
  "project.oss-stack.title": "OSS Data Stack & Web Backend",
  "project.oss-stack.description": "End-to-end pipeline van ruwe API-data naar zoekopdrachten voor een productie-webapp.",
  "project.oss-stack.input": "Ruwe JSON van 3 externe API's — inconsistente schema's, dagelijkse updates",
  "project.oss-stack.output": "Genormaliseerde, geïndexeerde documenten in Elasticsearch",
  "project.oss-stack.result": "Placeholder — vul echte metric in"
}
```

- [ ] **Step 7: Commit**

```bash
git add src/i18n/
git commit -m "feat: add i18n utility and EN/NL translation files"
```

---

## Task 3: Project data

**Files:**
- Create: `src/data/projects.ts`
- Create: `src/data/projects.test.ts`

- [ ] **Step 1: Write failing test**

`src/data/projects.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { projects } from './projects';

describe('projects data', () => {
  it('has exactly 3 projects', () => {
    expect(projects).toHaveLength(3);
  });

  it('each project has required fields', () => {
    for (const p of projects) {
      expect(p.id).toBeTruthy();
      expect(p.number).toBeTruthy();
      expect(Array.isArray(p.pipeline)).toBe(true);
      expect(p.pipeline.length).toBeGreaterThan(0);
      expect(Array.isArray(p.techBadges)).toBe(true);
      expect(p.techBadges.length).toBeGreaterThan(0);
    }
  });

  it('project ids are unique', () => {
    const ids = projects.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
```

- [ ] **Step 2: Run tests — verify they fail**

Run: `npm test`
Expected: FAIL — `Cannot find module './projects'`

- [ ] **Step 3: Implement projects.ts**

`src/data/projects.ts`:
```ts
export interface Project {
  id: string;
  number: string;
  pipeline: string[];
  techBadges: string[];
}

export const projects: Project[] = [
  {
    id: 'azure-dwh',
    number: '01',
    pipeline: ['ADF', 'Synapse', 'Power BI'],
    techBadges: ['Azure Data Factory', 'Synapse Analytics', 'Power BI', 'Data Vault 2.0', 'Azure DevOps'],
  },
  {
    id: 'churn-nlp',
    number: '02',
    pipeline: ['Raw data', 'Feature engineering', 'scikit-learn', 'Predictions API'],
    techBadges: ['Python', 'scikit-learn', 'Transformers', 'MLflow', 'FastAPI', 'pandas'],
  },
  {
    id: 'oss-stack',
    number: '03',
    pipeline: ['External APIs', 'Airflow', 'PostgreSQL', 'dbt', 'Elasticsearch', 'Web API'],
    techBadges: ['Apache Airflow', 'PostgreSQL', 'dbt', 'Docker', 'Elasticsearch'],
  },
];
```

- [ ] **Step 4: Run all tests — verify they pass**

Run: `npm test`
Expected: 6 tests PASS

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add project data with TypeScript interface"
```

---

## Task 4: Base layout

**Files:**
- Create: `src/layouts/Base.astro`

- [ ] **Step 1: Create Base.astro**

`src/layouts/Base.astro`:
```astro
---
import en from '../i18n/en.json';
import nl from '../i18n/nl.json';

const translations = { en, nl };
---
<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Fivedata — Data & AI Consulting</title>
    <meta name="description" content="Steven van Ombergen — Data & AI consultant specialising in Azure data warehousing, machine learning, and open-source data stacks." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-slate-900 text-white antialiased" style="font-family: 'Inter', system-ui, sans-serif;">
    <slot />
    <script define:vars={{ translations }}>
      window.__fd_t = translations;

      function setLang(lang) {
        document.documentElement.lang = lang;
        localStorage.setItem('fivedata-lang', lang);
        const dict = window.__fd_t[lang];
        if (!dict) return;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.dataset.i18n;
          if (dict[key] !== undefined) el.textContent = dict[key];
        });
        const enBtn = document.getElementById('lang-en');
        const nlBtn = document.getElementById('lang-nl');
        if (enBtn) enBtn.className = lang === 'en' ? 'text-emerald-400 font-semibold' : 'text-slate-400 hover:text-white';
        if (nlBtn) nlBtn.className = lang === 'nl' ? 'text-emerald-400 font-semibold' : 'text-slate-400 hover:text-white';
      }

      window.setLang = setLang;

      document.addEventListener('DOMContentLoaded', () => {
        const saved = localStorage.getItem('fivedata-lang') || 'en';
        setLang(saved);
      });
    </script>
  </body>
</html>
```

- [ ] **Step 2: Update src/pages/index.astro to use Base**

```astro
---
import Base from '../layouts/Base.astro';
---
<Base>
  <main class="bg-slate-900">
    <p class="text-white p-8">scaffold</p>
  </main>
</Base>
```

- [ ] **Step 3: Verify dev server renders without errors**

Run: `npm run dev`, open `http://localhost:4321`
Expected: White "scaffold" text on dark background. No console errors.

- [ ] **Step 4: Commit**

```bash
git add src/layouts/Base.astro src/pages/index.astro
git commit -m "feat: add Base layout with i18n client script"
```

---

## Task 5: Nav component

**Files:**
- Create: `src/components/Nav.astro`

- [ ] **Step 1: Create Nav.astro**

`src/components/Nav.astro`:
```astro
---
---
<nav class="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
  <div class="max-w-6xl mx-auto px-6 py-4 flex items-center gap-8">
    <div class="flex items-center gap-2">
      <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
      <span class="font-bold tracking-widest text-sm text-white">FIVEDATA</span>
    </div>
    <div class="ml-auto flex items-center gap-6">
      <a href="#projects" class="text-slate-400 text-sm hover:text-white transition-colors" data-i18n="nav.projects">Projects</a>
      <a href="#about" class="text-slate-400 text-sm hover:text-white transition-colors" data-i18n="nav.about">About</a>
      <div class="flex items-center gap-1 text-sm">
        <button id="lang-en" onclick="setLang('en')" class="text-emerald-400 font-semibold">EN</button>
        <span class="text-slate-600">|</span>
        <button id="lang-nl" onclick="setLang('nl')" class="text-slate-400 hover:text-white">NL</button>
      </div>
    </div>
  </div>
</nav>
```

- [ ] **Step 2: Add Nav to index.astro and verify**

```astro
---
import Base from '../layouts/Base.astro';
import Nav from '../components/Nav.astro';
---
<Base>
  <Nav />
  <main class="bg-slate-900 pt-16">
    <p class="text-white p-8">scaffold</p>
  </main>
</Base>
```

Run: `npm run dev`
Expected: Fixed dark nav bar with FIVEDATA logo, links, and EN|NL toggle visible.

- [ ] **Step 3: Commit**

```bash
git add src/components/Nav.astro src/pages/index.astro
git commit -m "feat: add sticky Nav component with language toggle"
```

---

## Task 6: Hero component

**Files:**
- Create: `src/components/Hero.astro`

- [ ] **Step 1: Create Hero.astro**

`src/components/Hero.astro`:
```astro
---
---
<section class="min-h-screen flex items-center justify-center bg-slate-900">
  <div class="max-w-6xl mx-auto px-6 text-center">
    <p class="text-emerald-500 text-xs tracking-[0.3em] uppercase mb-5" data-i18n="hero.role">
      Data &amp; AI Consultant
    </p>
    <h1 class="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
      Steven<br />van Ombergen
    </h1>
    <p
      class="text-slate-400 text-lg md:text-xl max-w-xl mx-auto mb-10"
      data-i18n="hero.tagline"
    >
      Building data systems that turn raw data into decisions.
    </p>
    <div class="flex gap-4 justify-center flex-wrap">
      <a
        href="#projects"
        class="bg-emerald-500 text-slate-900 font-bold px-6 py-3 rounded hover:bg-emerald-400 transition-colors"
        data-i18n="hero.cta.projects"
      >
        View projects
      </a>
      <a
        href="#contact"
        class="border border-slate-600 text-slate-300 px-6 py-3 rounded hover:border-slate-400 hover:text-white transition-colors"
        data-i18n="hero.cta.contact"
      >
        Contact
      </a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add Hero to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
---
<Base>
  <Nav />
  <main class="bg-slate-900">
    <Hero />
  </main>
</Base>
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: Full-viewport dark hero with green role label, large name, tagline, and two CTA buttons. EN/NL toggle updates tagline text.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.astro src/pages/index.astro
git commit -m "feat: add Hero component with i18n tagline"
```

---

## Task 7: TechStackCard component

**Files:**
- Create: `src/components/TechStackCard.astro`

- [ ] **Step 1: Create TechStackCard.astro**

`src/components/TechStackCard.astro`:
```astro
---
interface Props {
  pipeline: string[];
  badges: string[];
}
const { pipeline, badges } = Astro.props;
---
<div class="bg-slate-900/90 p-5 rounded-lg border border-slate-700 h-full">
  <p class="text-emerald-500 text-xs tracking-[0.2em] uppercase mb-4" data-i18n="section.techstack">
    Tech stack
  </p>
  <div class="flex flex-wrap items-center gap-2 mb-5">
    {pipeline.map((step, i) => (
      <>
        <div class="bg-slate-800 border border-emerald-900 rounded px-3 py-1.5 text-emerald-400 text-xs whitespace-nowrap">
          {step}
        </div>
        {i < pipeline.length - 1 && (
          <span class="text-slate-600 text-sm">→</span>
        )}
      </>
    ))}
  </div>
  <div class="flex flex-wrap gap-2">
    {badges.map(badge => (
      <span class="bg-emerald-900/40 text-emerald-400 border border-emerald-900 text-xs px-3 py-1 rounded-full">
        {badge}
      </span>
    ))}
  </div>
</div>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/TechStackCard.astro
git commit -m "feat: add TechStackCard with pipeline diagram and tech badges"
```

---

## Task 8: DataStoryCard component

**Files:**
- Create: `src/components/DataStoryCard.astro`

- [ ] **Step 1: Create DataStoryCard.astro**

`src/components/DataStoryCard.astro`:
```astro
---
interface Props {
  projectId: string;
}
const { projectId } = Astro.props;

import en from '../i18n/en.json';
const e = en as Record<string, string>;
---
<div class="bg-slate-900/85 p-5 rounded-lg border border-slate-700 h-full">
  <p class="text-emerald-500 text-xs tracking-[0.2em] uppercase mb-4" data-i18n="section.datastory">
    Data story
  </p>
  <div class="flex flex-col gap-3">
    <div class="bg-slate-800 rounded p-3">
      <p class="text-slate-500 text-xs uppercase tracking-wide mb-1" data-i18n="section.input">Input</p>
      <p
        class="text-slate-300 text-sm leading-relaxed"
        data-i18n={`project.${projectId}.input`}
      >
        {e[`project.${projectId}.input`]}
      </p>
    </div>
    <p class="text-center text-emerald-500 text-lg leading-none">↓</p>
    <div class="bg-slate-800 rounded p-3">
      <p class="text-slate-500 text-xs uppercase tracking-wide mb-1" data-i18n="section.output">Output</p>
      <p
        class="text-slate-300 text-sm leading-relaxed"
        data-i18n={`project.${projectId}.output`}
      >
        {e[`project.${projectId}.output`]}
      </p>
    </div>
    <p class="text-center text-emerald-500 text-lg leading-none">↓</p>
    <div class="bg-emerald-900/25 border border-emerald-900 rounded p-3">
      <p class="text-slate-500 text-xs uppercase tracking-wide mb-1" data-i18n="section.result">Result</p>
      <p
        class="text-emerald-400 text-sm font-semibold"
        data-i18n={`project.${projectId}.result`}
      >
        {e[`project.${projectId}.result`]}
      </p>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/DataStoryCard.astro
git commit -m "feat: add DataStoryCard with input/output/result blocks"
```

---

## Task 9: ProjectSection component

**Files:**
- Create: `src/components/ProjectSection.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Create ProjectSection.astro**

`src/components/ProjectSection.astro`:
```astro
---
import type { Project } from '../data/projects';
import TechStackCard from './TechStackCard.astro';
import DataStoryCard from './DataStoryCard.astro';
import en from '../i18n/en.json';

interface Props {
  project: Project;
}
const { project } = Astro.props;
const e = en as Record<string, string>;
---
<section
  id={project.id}
  class="min-h-screen flex flex-col justify-center"
  style="background-color: #1e293b; background-image: radial-gradient(circle, rgba(16,185,129,0.25) 1px, transparent 1px); background-size: 14px 14px;"
>
  <div
    class="w-full min-h-screen flex flex-col justify-center"
    style="background: linear-gradient(90deg, rgba(15,23,42,1) 0%, rgba(15,23,42,0.88) 45%, rgba(15,23,42,0.15) 100%);"
  >
    <div class="max-w-6xl mx-auto px-6 py-24 w-full">
      <p class="text-emerald-500 text-xs tracking-[0.3em] uppercase mb-3">{project.number}</p>
      <h2
        class="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
        data-i18n={`project.${project.id}.title`}
      >
        {e[`project.${project.id}.title`]}
      </h2>
      <p
        class="text-slate-400 text-lg max-w-xl mb-12"
        data-i18n={`project.${project.id}.description`}
      >
        {e[`project.${project.id}.description`]}
      </p>
      <div class="grid md:grid-cols-2 gap-6">
        <TechStackCard pipeline={project.pipeline} badges={project.techBadges} />
        <DataStoryCard projectId={project.id} />
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add projects to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import ProjectSection from '../components/ProjectSection.astro';
import { projects } from '../data/projects';
---
<Base>
  <Nav />
  <main class="bg-slate-900">
    <Hero />
    <div id="projects">
      {projects.map(project => <ProjectSection project={project} />)}
    </div>
  </main>
</Base>
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: Three full-viewport project sections with green dot-grid backgrounds, gradient overlay, title, description, pipeline diagram, and data story cards. Language toggle swaps all text.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProjectSection.astro src/pages/index.astro
git commit -m "feat: add ProjectSection with TechStackCard and DataStoryCard"
```

---

## Task 10: About component

**Files:**
- Create: `src/components/About.astro`

**Note:** Place `public/avatar/me.jpg` in the repo before this step.

- [ ] **Step 1: Create About.astro**

`src/components/About.astro`:
```astro
---
---
<section id="about" class="bg-slate-900 py-24">
  <div class="max-w-6xl mx-auto px-6">
    <p class="text-emerald-500 text-xs tracking-[0.3em] uppercase mb-8" data-i18n="about.title">
      About
    </p>
    <div class="flex flex-col md:flex-row gap-12 items-start">
      <div class="flex-shrink-0">
        <img
          src="/avatar/me.jpg"
          alt="Steven van Ombergen"
          class="w-32 h-32 rounded-full object-cover border-2 border-emerald-900"
        />
      </div>
      <div class="flex-1">
        <p
          class="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl"
          data-i18n="about.bio"
        >
          Data &amp; AI consultant based in the Netherlands, specialising in Azure data warehousing,
          machine learning, and open-source data stacks. I help organisations turn complex,
          fragmented data into reliable systems that inform decisions.
        </p>
        <p class="text-emerald-500 text-xs tracking-[0.2em] uppercase mb-4" data-i18n="about.skills.label">
          Skills
        </p>
        <div class="flex flex-wrap gap-2 mb-8">
          {[
            'Azure Data Factory', 'Synapse Analytics', 'Power BI', 'Data Vault 2.0',
            'Python', 'scikit-learn', 'Transformers', 'MLflow', 'FastAPI',
            'Apache Airflow', 'PostgreSQL', 'dbt', 'Docker', 'Elasticsearch',
          ].map(skill => (
            <span class="bg-slate-800 text-slate-300 border border-slate-700 text-xs px-3 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>
        <div class="inline-flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span class="text-emerald-400 text-sm" data-i18n="about.availability">
            Available for projects
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add About to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import ProjectSection from '../components/ProjectSection.astro';
import About from '../components/About.astro';
import { projects } from '../data/projects';
---
<Base>
  <Nav />
  <main class="bg-slate-900">
    <Hero />
    <div id="projects">
      {projects.map(project => <ProjectSection project={project} />)}
    </div>
    <About />
  </main>
</Base>
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: About section with circular avatar photo, bio paragraph, skill badges, and pulsing green availability indicator.

- [ ] **Step 4: Commit**

```bash
git add src/components/About.astro src/pages/index.astro public/avatar/
git commit -m "feat: add About section with avatar, skills, and availability"
```

---

## Task 11: Contact component

**Files:**
- Create: `src/components/Contact.astro`

- [ ] **Step 1: Create Contact.astro**

`src/components/Contact.astro`:
```astro
---
---
<section id="contact" class="bg-slate-900 border-t border-slate-800 py-24">
  <div class="max-w-6xl mx-auto px-6">
    <p class="text-emerald-500 text-xs tracking-[0.3em] uppercase mb-4" data-i18n="contact.title">
      Get in touch
    </p>
    <p class="text-slate-400 text-lg mb-12" data-i18n="contact.subtitle">
      Have a project in mind? Let's talk.
    </p>

    <div class="grid md:grid-cols-2 gap-12">
      <!-- Links -->
      <div class="flex flex-col gap-4">
        <a
          href="mailto:steven@fivedata.nl"
          class="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors group"
        >
          <span class="text-emerald-500 text-lg">@</span>
          <span>steven@fivedata.nl</span>
        </a>
        <a
          href="https://www.linkedin.com/in/steven-van-ombergen-0bb62a8/"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors"
        >
          <span class="text-emerald-500 font-bold text-sm">in</span>
          <span>LinkedIn</span>
        </a>
        <a
          href="https://github.com/svombergen/"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors"
        >
          <span class="text-emerald-500 font-bold text-sm">&lt;/&gt;</span>
          <span>GitHub</span>
        </a>
      </div>

      <!-- Contact form — UI only, action to be configured -->
      <form
        action="#"
        method="POST"
        class="flex flex-col gap-4"
      >
        <div>
          <label class="block text-slate-400 text-xs uppercase tracking-wide mb-2" data-i18n="contact.form.name">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            class="w-full bg-slate-800 border border-slate-700 text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <div>
          <label class="block text-slate-400 text-xs uppercase tracking-wide mb-2" data-i18n="contact.form.email">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            class="w-full bg-slate-800 border border-slate-700 text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <div>
          <label class="block text-slate-400 text-xs uppercase tracking-wide mb-2" data-i18n="contact.form.message">
            Message
          </label>
          <textarea
            name="message"
            rows="4"
            required
            class="w-full bg-slate-800 border border-slate-700 text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
          ></textarea>
        </div>
        <button
          type="submit"
          class="bg-emerald-500 text-slate-900 font-bold px-6 py-3 rounded hover:bg-emerald-400 transition-colors self-start"
          data-i18n="contact.form.send"
        >
          Send message
        </button>
      </form>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Wire Contact into index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import ProjectSection from '../components/ProjectSection.astro';
import About from '../components/About.astro';
import Contact from '../components/Contact.astro';
import { projects } from '../data/projects';
---
<Base>
  <Nav />
  <main class="bg-slate-900">
    <Hero />
    <div id="projects">
      {projects.map(project => <ProjectSection project={project} />)}
    </div>
    <About />
    <Contact />
  </main>
</Base>
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: Contact section with email/LinkedIn/GitHub links and a styled form (Name, Email, Message, Send button). Language toggle updates all labels. Form submit does nothing (action="#").

- [ ] **Step 4: Commit**

```bash
git add src/components/Contact.astro src/pages/index.astro
git commit -m "feat: add Contact section with links and form UI"
```

---

## Task 12: Run full test suite and type-check

- [ ] **Step 1: Run tests**

Run: `npm test`
Expected: All tests PASS (i18n utility × 3, project data × 3)

- [ ] **Step 2: Run type-check**

Run: `npm run check`
Expected: No TypeScript errors

- [ ] **Step 3: Fix any errors before continuing**

If errors: fix them before proceeding to Task 13.

---

## Task 13: Build, commit dist/, update .cpanel.yml

**Files:**
- Modify: `.cpanel.yml`

- [ ] **Step 1: Run production build**

Run: `npm run build`
Expected: Build completes with no errors. `dist/` directory created containing `index.html` and assets.

- [ ] **Step 2: Verify dist/index.html exists and contains expected content**

Run: `grep -l "FIVEDATA" dist/index.html`
Expected: `dist/index.html`

- [ ] **Step 3: Update .cpanel.yml to deploy from dist/**

`.cpanel.yml`:
```yaml
deployment:
  tasks:
    - export DEPLOYPATH=/home/fivedata/public_html
    - /bin/cp -r dist/* $DEPLOYPATH
    - /usr/bin/find $DEPLOYPATH -type d -exec /bin/chmod 755 {} \;
    - /usr/bin/find $DEPLOYPATH -type f -exec /bin/chmod 644 {} \;
```

- [ ] **Step 4: Commit everything including dist/**

```bash
git add .cpanel.yml dist/ src/
git commit -m "feat: production build — fivedata.nl portfolio complete"
```

- [ ] **Step 5: Push to remote**

Run: `git push`
Expected: cPanel picks up the push and runs the deployment tasks, copying `dist/*` to `public_html`.

- [ ] **Step 6: Verify live site**

Open `https://fivedata.nl` in a browser.
Expected: Portfolio loads with dark green theme, three project sections, working EN/NL toggle, and contact form.

---

## Post-launch

- Replace placeholder metrics in `src/i18n/en.json` and `nl.json` (keys: `project.churn-nlp.result`, `project.oss-stack.result`) with real numbers, then rebuild and push.
- Replace dot-grid backgrounds with real dashboard/map screenshots: add images to `public/images/` and set as CSS `background-image` in `ProjectSection.astro`.
- Wire contact form action to Formspree or similar by setting `action="https://formspree.io/f/<id>"` in `Contact.astro`.
- Review Dutch translations in `nl.json` for accuracy.
