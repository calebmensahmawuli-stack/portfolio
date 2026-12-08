# Caleb Mawuli Mensah: Portfolio

A fast, accessible, search-friendly personal portfolio. React 18 + Vite + React Router, plain CSS with design tokens, deployed as a static site on Vercel.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Optimizes images, builds the site, and prerenders every page to HTML in `dist/` |
| `npm run preview` | Serves the built site locally (use this to check what visitors will get) |
| `npm run contrast` | Checks your theme colors against the WCAG AA contrast minimum |
| `npm run prelaunch` | Lists placeholder content you haven't replaced yet |

If npm says a package's install script is blocked, run `npm install-scripts ls`, then approve each package it lists, for example `npm install-scripts approve sharp`.

## Updating your content

You never need to edit components to change text.

| To change | Edit |
|---|---|
| Name, title, tagline, email, social links | `src/data/content.js` |
| Bio, skills, projects, experience, education, résumé link | `src/data/sections.js` |
| Contact form address | `src/data/contact.js` |
| Research interests, projects, publications | `src/data/research.js` |
| Colors, fonts, spacing | `src/styles/tokens.css` |

**Add a project:** copy a whole project block in `sections.js`, paste it below, and change its details. Its `slug` becomes the page address (`/projects/your-slug`), so use lowercase letters and hyphens.

**Images:** put photos in `public/images/` (JPG or PNG, no spaces in the filename), then reference them as `/images/yourfile.jpg` in `sections.js`. The build converts them to AVIF and WebP in several sizes automatically.

**Résumé:** replace `public/Caleb-Mawuli-Mensah-Resume.pdf` with a real PDF under the same name. Export it from your word processor; renaming a `.docx` does not make it a PDF.

## Project structure

```
portfolio/
├── index.html                 Page template (prerendering fills in the placeholders)
├── vercel.json                Hosting config and security headers
├── LAUNCH-CHECKLIST.md        Work through this before sharing the site
├── public/                    Files served as they are: images, résumé, icons, share image
├── scripts/
│   ├── optimize-images.mjs    AVIF/WebP conversion
│   ├── prerender.mjs          Builds real HTML per page, sitemap.xml and robots.txt
│   ├── site-url.mjs           Decides the site's public address
│   ├── check-contrast.mjs     Color contrast check
│   └── prelaunch-check.mjs    Finds leftover placeholders
└── src/
    ├── data/                  All your content
    ├── components/            Header, Hero art, About, Projects, Experience, Contact, form, SEO, images
    ├── pages/                 Home, ProjectPage, NotFound
    ├── styles/                tokens.css (design tokens), global.css, sections.css, contact.css, a11y.css
    ├── head.js                Builds each page's title and sharing tags
    ├── entry-server.jsx       Used at build time to render pages to HTML
    └── main.jsx               Browser entry
```

## How it works

**Prerendering.** A plain React app sends an empty page and builds it in the browser, which search engines and link previews handle poorly. `npm run build` renders each page (home, every project, the 404) to real HTML first. In the browser, React then attaches to that HTML.

**SEO and sharing.** Each page has its own title, description, canonical link, Open Graph and Twitter tags. The home page includes Person structured data. `sitemap.xml` and `robots.txt` are generated at build time. The share image is `public/og-image.png`.

**Site address.** Canonical links and the sitemap need the full address. It comes from `SITE_URL` if set, otherwise from Vercel's production address, otherwise localhost. See `scripts/site-url.mjs`.

**Themes.** Light and dark follow the system setting, can be toggled manually, and the choice is remembered. `public/theme-init.js` applies it before the page paints, so there is no flash.

**Contact form.** It validates in the browser, includes a hidden spam-trap field, and sends to Formspree. It shows sending, success and error states, and always offers your email address as a fallback.

**Security headers.** `vercel.json` sets a strict Content-Security-Policy (only your own files, plus Formspree for the form), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS, `X-Frame-Options` and a cross-origin policy. If you add a third-party script (analytics, fonts from another site), you must also allow it in the policy.

## Deploying to Vercel

### 1. Set up the contact form (Formspree)
1. Sign up at formspree.io and click **New Form**. Name it "Portfolio contact" and enter the email address where you want messages.
2. Copy your form's address: `https://formspree.io/f/abcdwxyz`. The ID is the last part (`abcdwxyz`).
3. Open `src/data/contact.js` and put the ID between the quotes.
4. After your first test message, Formspree emails you a confirmation link. Click it, or messages won't arrive.

### 2. Put the project on GitHub
```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
cd ~/Desktop/portfolio
git init -b main
git add .
git status          # node_modules, dist and .env must NOT be listed
git commit -m "Initial portfolio"
```
On github.com create a new **empty** repository (no README, no license). Then:
```bash
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
GitHub does not accept your account password here. When prompted, use a **personal access token** (GitHub, Settings, Developer settings, Personal access tokens) as the password, or install the GitHub CLI and run `gh auth login`.

### 3. Deploy on Vercel
1. Go to vercel.com and sign up with your GitHub account.
2. Click **Add New, then Project**, and import your `portfolio` repository.
3. Vercel detects Vite. Leave the settings as they are, because `vercel.json` supplies the build command and output folder.
4. Click **Deploy**. After a minute or two you get an address like `https://portfolio-abc123.vercel.app`.
5. Optional: in **Settings, General, Project Name**, choose a cleaner name. Then go to **Deployments** and redeploy so the canonical links use the new address.

From now on, every `git push` to `main` deploys automatically.

### 4. Check the live site
Open your address, then check:
- `/sitemap.xml` and `/robots.txt` show your real `vercel.app` address (not `localhost`)
- View source (`Ctrl+U`) shows `<link rel="canonical">` with the same address
- The browser console (`F12`) shows no red "Content Security Policy" errors
- The contact form sends a message

If the sitemap or canonical link shows `localhost`, add an environment variable in Vercel (**Settings, Environment Variables**): name `SITE_URL`, value your full address (`https://your-name.vercel.app`), then redeploy.

### 5. Later: a custom domain
1. Buy a domain from any registrar.
2. In Vercel, open **Settings, Domains**, add it, and create the DNS records Vercel shows you at your registrar. Use exactly the values Vercel displays.
3. Set `SITE_URL` to the new address in Vercel's environment variables and redeploy.
4. Update the address wherever you've shared the old one.

### 6. Make it findable
Add your site in Google Search Console, verify it, and submit `https://your-address/sitemap.xml`. Test your link preview with a link-preview checker such as opengraph.xyz.

## Troubleshooting

| Problem | Fix |
|---|---|
| Red error screen in dev | A missing quote or comma in a data file. The terminal gives the line number |
| Photo shows broken | Check the filename (capital letters count, no spaces) and that the path starts with `/images/` |
| Résumé won't open | The file isn't a real PDF. Run `file public/Caleb-Mawuli-Mensah-Resume.pdf`; it should say `PDF document` |
| Images aren't optimized | Install the image tool: `npm install -D sharp`, then re-run |
| Contact form says it couldn't send | Formspree ID missing or wrong, form not confirmed, or you're offline |
| `Port 5173 is in use` | An old copy is running: `fuser -k 5173/tcp` |
| Vercel build fails on `sharp` or `esbuild` | Open the build log and copy the first error line. It is usually a blocked install script |
| Preview and build look different | Run `npm run build && npm run preview`, which is what visitors get |

## Status
All four stages are built: layout and design system, content and case studies, accessibility/SEO/performance, and the contact form with deployment setup.
