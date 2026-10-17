# Aya Haiti · Portfolio

Personal portfolio of **Aya Haiti**, engineering student in Digital Transformation & AI.
Built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS**, with icons from **lucide-react**.
Bilingual (English / French). All project illustrations are hand-made SVG components. No confidential content.

---

## 1. Requirements

- **Node.js 20 or newer** (`node -v` to check). Download it from https://nodejs.org (LTS version).
- npm, which comes with Node.

## 2. Install

```bash
cd aya-portfolio
npm install
```

## 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000. The page reloads automatically when you edit a file.

## 4. Build

```bash
npm run build     # production build (what Vercel runs)
npm start         # serve the production build on http://localhost:3000
```

Optional, a fully static copy in `/out` (for any static host):

```bash
npm run export
```

## 5. Deploy on Vercel and get your public link

1. Create a free account at https://vercel.com (sign in with GitHub).
2. Push this folder to a new GitHub repository, for example `aya-portfolio`:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/aya-haiti/aya-portfolio.git
   git push -u origin main
   ```
3. On Vercel, click **Add New → Project**, choose the `aya-portfolio` repository, and click **Deploy**.
   Vercel detects Next.js automatically; no settings to change.
4. After about a minute you get a public link like `https://aya-portfolio.vercel.app`.
   You can rename it in **Project → Settings → Domains** (e.g. `aya-haiti.vercel.app`).
5. Put that link in `src/content/profile.ts` (`siteUrl`), on your CV and on LinkedIn.
   Every `git push` redeploys the site automatically.

---

## Folder structure

```
aya-portfolio/
├─ public/
│  ├─ aya-haiti.jpg                  ← your photo
│  ├─ Aya_Haiti_CV_EN.pdf            ← English CV (public version, no phone number)
│  ├─ Aya_Haiti_CV_FR.pdf            ← French CV (public version, no phone number)
│  ├─ certificate-volunteering.pdf   ← volunteering certificate (personal data masked)
│  ├─ og-image.png                   ← LinkedIn / social sharing image (1200×630)
│  └─ icon.svg                       ← browser tab icon
├─ src/
│  ├─ app/
│  │  ├─ (en)/                       ← English: "/" and "/projects/<slug>"
│  │  ├─ (fr)/fr/                    ← French:  "/fr" and "/fr/projects/<slug>"
│  │  └─ globals.css                 ← color palette (light + dark), animations
│  ├─ i18n/
│  │  ├─ config.ts                   ← languages, URL helpers
│  │  └─ ui.ts                       ← interface labels in EN and FR (buttons, menu, headings)
│  ├─ content/                       ← ALL the site text, in EN and FR
│  │  ├─ profile.ts                  ← links, title, tagline, About text
│  │  ├─ experience.ts  projects.ts  repositories.ts  skills.ts  education.ts
│  ├─ views/                         ← HomeView / ProjectView (shared by both languages)
│  ├─ components/                    ← sections, header, language switch, theme toggle
│  │  └─ visuals/                    ← one SVG illustration per project (+ labels.ts in EN/FR)
│  ├─ lib/                           ← fonts, SEO metadata, file checks
│  └─ fonts/                         ← self-hosted WOFF2 fonts (Fraunces, Plus Jakarta Sans)
```

## Languages (EN / FR)

- English is the default at `/`, French lives at `/fr`. The **EN | FR** switch in the header
  (and in the mobile menu) opens the same page in the other language.
- Every text exists twice: `en: {...}` and `fr: {...}`. Interface labels are in `src/i18n/ui.ts`,
  content in `src/content/*.ts`, labels drawn inside project diagrams in `src/components/visuals/labels.ts`.
- Facts shared by both languages (dates, stack, links, team, metrics) are written once.

## How to edit your content

| To change…                          | Edit                                   |
|-------------------------------------|----------------------------------------|
| Title, tagline, links, About text   | `src/content/profile.ts`               |
| Internships                         | `src/content/experience.ts`            |
| Featured projects, teams, detail pages | `src/content/projects.ts`           |
| Other repositories                  | `src/content/repositories.ts`          |
| Skills and languages                | `src/content/skills.ts`                |
| Education and volunteering          | `src/content/education.ts`             |
| Buttons, menu, section headings     | `src/i18n/ui.ts`                       |
| Colors (light and dark)             | `src/app/globals.css`                  |

Search for **`TODO`** to find internal notes (they are code comments and never appear on the site).

**Team section:** add names to `team` in `projects.ts` only when they are confirmed. Projects without
`team` show no Team block. `kind: "collaborative"` shows the "Collaborative Academic Project" badge.

## Where to replace the photo, CVs and certificate

Replace the files in `public/` and keep the same names:

- Photo → `public/aya-haiti.jpg`
- CVs → `public/Aya_Haiti_CV_EN.pdf` and `public/Aya_Haiti_CV_FR.pdf`
- Certificate → `public/certificate-volunteering.pdf`
- Sharing image → `public/og-image.png` (1200 × 630)

**Missing files are handled automatically:** at build time the site checks `public/`. If a CV is missing,
the "Download CV" button for that language is hidden; if the certificate is missing, "View Certificate" is hidden.
No broken links.

> Privacy: everything in `public/` is downloadable by anyone. Never upload a document that shows your
> ID number (CIN), date of birth, home address or phone number.

## LinkedIn sharing

Titles, descriptions, Open Graph and Twitter tags are generated for every page and language (`src/lib/metadata.ts`).
On Vercel the public URL is detected automatically. With a custom domain, add an environment variable
`NEXT_PUBLIC_SITE_URL=https://your-domain` in Vercel → Project → Settings → Environment Variables.
After publishing, check the preview with https://www.linkedin.com/post-inspector/

## Design notes

- Palette: ivory background, ink-blue text, muted plum accent, dusty rose and sage details.
- Typography: Fraunces (display, soft serif) and Plus Jakarta Sans (body), self-hosted (no external font requests).
- Light / dark theme toggle in the header; the choice is remembered in the browser.
- Signature: the arched portrait with thin data-flow lines (scattered points becoming structured nodes), drawn once on load.
- Animations: soft fade-up of sections and staggered project content, hover states. Everything is disabled
  when the visitor has "reduce motion" turned on, and content stays visible if JavaScript is off.
