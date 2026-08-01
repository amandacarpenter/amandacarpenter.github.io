# Amanda the Carpenter — Portfolio

A fully static, single-page portfolio for **Amanda Carpenter** — instructional designer, accessibility specialist, and educator in Southern California.

No build step, no dependencies, no backend. Every path is relative, so it works from a repo root, a `/docs` folder, or a project subpath on GitHub Pages.

---

## File structure

```
amanda-portfolio/
├── index.html            Single long-scroll page (Work, Services, About, Contact)
├── 404.html              Self-contained not-found page (inline CSS, own theme handling)
├── favicon.svg           32×32 mark
├── robots.txt            Allows all, points to sitemap
├── sitemap.xml           Single canonical URL
├── .nojekyll             Stops GitHub Pages from running Jekyll
├── README.md
└── assets/
    ├── css/styles.css    Design tokens, layout, components, light/dark themes
    ├── js/main.js        Theme toggle, mobile menu, scroll reveal, footer year
    └── img/*.webp        25 optimized images (all sourced from Amanda's own work)
```

## Local preview

Any static server works:

```bash
cd amanda-portfolio
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

## Deploying to GitHub Pages

### Option A — new repo, deploy from `main` branch root

```bash
cd amanda-portfolio
git init                      # already done locally; skip if .git exists
git add -A
git commit -m "Initial portfolio site"
git branch -M main

# create an empty PUBLIC repo on github.com first (no README, no .gitignore),
# then:
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Build and deployment**
- Source: **Deploy from a branch**
- Branch: **main**, folder: **/ (root)**
- Save. The site appears at `https://<username>.github.io/<repo>/` in 1–2 minutes.

For a URL with no subpath (`https://<username>.github.io/`), name the repo exactly `<username>.github.io`.

### Option B — using the GitHub CLI

```bash
cd amanda-portfolio
gh repo create <repo> --public --source=. --remote=origin --push
gh api -X POST repos/<username>/<repo>/pages -f 'source[branch]=main' -f 'source[path]=/'
```

### Updating the live site

```bash
git add -A && git commit -m "Update copy" && git push
```

Pages redeploys automatically.

## Custom domain (`amandathecarpenter.com`)

Do this **after** the Pages site is confirmed live, and only when you are ready to move the domain off Wix.

1. At the DNS host for `amandathecarpenter.com`, create four `A` records for the apex (`@`) pointing to GitHub Pages:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
   Optionally add `AAAA` records for IPv6:
   ```
   2606:50c0:8000::153
   2606:50c0:8001::153
   2606:50c0:8002::153
   2606:50c0:8003::153
   ```
2. Add a `CNAME` record for `www` pointing to `<username>.github.io`.
3. In the repo: **Settings → Pages → Custom domain**, enter `amandathecarpenter.com` and Save. GitHub creates the `CNAME` file in the repo for you — do not hand-create it beforehand.
4. Wait for the DNS check to pass, then tick **Enforce HTTPS**.
5. `git pull` locally so the GitHub-created `CNAME` file ends up in your working copy.

No `CNAME` file ships with this repo on purpose, so the site can be tested on a `github.io` URL without hijacking the live domain.

### If a different domain is used

Update the canonical and Open Graph URLs in `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, the JSON-LD `url`) and the URL in `sitemap.xml` and `robots.txt`.

## Design and accessibility notes

- **Palette** derived from Amanda's existing street-art brand illustration: warm ivory `#faf6ef`, deep ink `#14201f`, one teal accent `#0c6b71`, coral `#c2482e` reserved for small non-text highlights. Dark theme is a separate token set, not an inversion.
- **Type**: Fraunces (display) + Public Sans (body), loaded from Google Fonts with `preconnect`.
- **Theme toggle** defaults to `prefers-color-scheme` and keeps the visitor's manual choice in memory for the current page view. It does not require cookies or browser storage.
- **Accessibility**: skip link, semantic landmarks, unbroken h1→h4 outline, descriptive alt text on every image, visible focus rings, 44px minimum interactive targets, `prefers-reduced-motion` fully bypasses the scroll-reveal animation, and no content depends on JavaScript to be readable.
- **Contrast** (measured): body text 10.0:1, muted text 5.2:1, teal accent on ivory 5.8:1, dark-mode accent 8.8:1 — all above WCAG 2.1 AA.
- Every external link uses `target="_blank" rel="noopener noreferrer"`.

## Content sourcing

All imagery is Amanda's own work, downloaded from her existing site, her YouTube channel, or screenshots of sites she built, then converted to WebP. No stock photography and no placeholders. No metrics, testimonials, or outcomes are claimed that are not directly evidenced.
