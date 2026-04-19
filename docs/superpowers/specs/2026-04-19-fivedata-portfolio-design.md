# fivedata.nl — Portfolio Site Design

**Date:** 2026-04-19  
**Domain:** fivedata.nl  
**Owner:** Steven van Ombergen

---

## Goal

A professional consulting profile and project portfolio for Steven van Ombergen — Data & AI consultant. Showcases three projects to prospective clients. Clean, memorable, technically credible.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Astro (static output) |
| Build output | `dist/` committed to git |
| Deployment | cPanel Git Version Control → copies `dist/*` to `public_html` |
| Config file | `.cpanel.yml` — updated to copy from `dist/` |
| Styling | Tailwind CSS (via Astro integration) |
| Language | English default, Dutch toggle (i18n via Astro content collections or JSON files) |

---

## Visual Identity

| Token | Value |
|---|---|
| Background | `#0f172a` (slate-900) |
| Surface | `#1e293b` (slate-800) |
| Accent | `#10b981` (emerald-500) |
| Accent dim | `#065f46` (emerald-900) |
| Text primary | `#f8fafc` |
| Text secondary | `#94a3b8` |
| Font | System UI / Inter |

Dark slate + emerald green. Terminal/data aesthetic. Dot-grid pattern (`radial-gradient`) used as project section backgrounds.

---

## Page Structure

Single scrolling page. Sections in order:

### 1. Nav (sticky)
- Logo: green dot + `FIVEDATA` wordmark
- Anchor links: Projects · About
- Language toggle: `EN` / `NL`

### 2. Hero (full viewport height)
- Role label: `DATA & AI CONSULTANT` (small caps, green)
- Name: Steven van Ombergen (large, white)
- Tagline: one line — "Building data systems that turn raw data into decisions."
- Two CTAs: `View projects` (green filled) · `Contact` (outline)

### 3. Projects (×3 sections)

Each project is a full-viewport-height section. Structure:

**Background layer:** dot-grid pattern (`radial-gradient(circle, rgba(16,185,129,0.25) 1px, transparent 1px), background-size: 14px 14px`) over dark surface. In production, this is replaced or overlaid with a real screenshot, dashboard image, or world map graphic per project.

**Overlay layer:** left-to-right gradient mask (`linear-gradient(90deg, #0f172a 100%, transparent)`) fading the background rightward.

**Content (two columns below the title block):**

- **Title block** (full width, over overlay): project number + name + 1–2 line description
- **Tech stack card**: inline pipeline diagram (boxes + arrows showing data flow) + tech badge pills
- **Data story card**: Input block → Output block → Result block (with green highlight on the result metric)

### 4. About
- Avatar: `public/avatar/me.jpg`
- Short bio (2–3 sentences)
- Skills list
- Availability badge (e.g. "Available for projects — Q3 2026")

### 5. Contact
- Email link
- LinkedIn
- GitHub
- Contact form: Name · Email · Message · Send button (HTML form, action TBD — wired up later to a service such as Formspree or custom backend)
- Form ships as UI-complete but non-functional until action is configured

---

## Projects

### 01 — Azure Data Warehousing
- **Description:** Enterprise data warehouse on Azure integrating 50+ source systems.
- **Tech stack pipeline:** API/DB sources → Azure Data Factory → Azure Synapse → Power BI
- **Additional tech:** Data Vault 2.0 modelling, Azure DevOps CI/CD
- **Data story:**
  - Input: 50+ heterogeneous source systems (ERP, CRM, flat files)
  - Output: Single governed DWH with self-service Power BI reports
  - Result: Reporting time cut from days to minutes *(confirm real metric)*
- **Background visual:** Power BI dashboard screenshot or world map showing data source locations

### 02 — Churn & NLP (AI / ML)
- **Description:** ML models for customer churn prediction and NLP text classification.
- **Tech stack pipeline:** Raw data → Feature engineering (pandas) → scikit-learn / Transformers → Predictions API
- **Additional tech:** Python, Jupyter, MLflow (experiment tracking), FastAPI
- **Data story:**
  - Input: Customer transaction history + unstructured support tickets
  - Output: Churn probability scores + text category labels
  - Result: Churn rate reduced by 18%; ticket routing automated *(confirm real metrics)*
- **Background visual:** Model metrics dashboard or confusion matrix screenshot

### 03 — OSS Data Stack & Web Backend
- **Description:** Open-source end-to-end pipeline from raw API data to full-text search powering a production web app.
- **Tech stack pipeline:** External APIs → Airflow DAG → PostgreSQL → dbt models → Elasticsearch → Web app API
- **Additional tech:** Docker Compose for local dev + production parity
- **Data story:**
  - Input: Raw JSON from 3 external APIs — inconsistent schemas, daily updates
  - Output: Normalised, indexed documents in Elasticsearch
  - Result: Search latency cut from 2.4s → 48ms *(confirm real metrics)*
- **Background visual:** Architecture diagram or Airflow DAG screenshot

---

## i18n

- Default language: English
- Toggle switches to Dutch
- Implementation: JSON translation files per language (`en.json`, `nl.json`) bundled into the page at build time; JS toggle swaps visible language at runtime
- All section headings, labels, CTAs, and project descriptions are translated
- No URL-based routing — single `index.html`, language state held in JS

---

## Deployment

```yaml
# .cpanel.yml
deployment:
  tasks:
    - export DEPLOYPATH=/home/<user>/public_html
    - /bin/cp -r dist/* $DEPLOYPATH
    - /usr/bin/find $DEPLOYPATH -type d -exec /bin/chmod 755 {} \;
    - /usr/bin/find $DEPLOYPATH -type f -exec /bin/chmod 644 {} \;
```

Build locally → `npm run build` → commit `dist/` → push → cPanel pulls and runs deployment tasks.

---

## Out of Scope

- Contact form backend integration (form UI is in scope; action endpoint is not)
- Blog / case study pages
- CMS integration
- Analytics (can be added later as a script tag)
- Animations beyond CSS transitions
