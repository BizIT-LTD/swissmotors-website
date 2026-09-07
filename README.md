# Swiss Motors

Lightweight HTML/CSS/JavaScript website for Swiss Motors, Mona Vale. All 14 requested pages and the custom 404 are built locally and approved for production preparation. There are no production dependencies, contact forms, tracking scripts or external font requests. Nothing has been pushed or deployed.

## Preview locally

From this folder, run:

```powershell
python scripts/preview.py
```

Open **http://127.0.0.1:8000/**. Stop with Ctrl+C. The preview binds to your own machine. Use HTTP preview rather than opening HTML files directly, because links are relative to the site root.

## Structure and editing

- `index.html` and each page folder's `index.html`: complete, crawlable static pages.
- `assets/css/style.css` and `assets/js/main.js`: responsive design and accessible mobile navigation.
- `assets/images/`, `assets/icons/`, `favicon.ico`: optimised images and logo-derived icons. Supplied originals remain in `assets/`.
- `scripts/content.py`: central business details and service copy. `scripts/build.py`: shared navigation, page layouts, Home/About/Contact/Privacy copy and SEO generation.
- `scripts/optimise_assets.py`: image mapping and reproducible WebP/icon generation. Replace the corresponding original and rerun this script; alt text is in the content/build scripts.
- `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`, `.htaccess`: discovery, app icons and hosting configuration.
- `docs/`: source audit, asset inventory, page list, screenshots and test reports. `tests/`: repeatable browser and Lighthouse checks.

After editing business details or content, rebuild. Some human-readable address/hours phrasing also appears in shared templates: search the repository for the old value when making changes. The structured business entity and phone/email buttons use `BUSINESS` in `scripts/content.py`.

```powershell
python -m pip install -r requirements.txt
python scripts/optimise_assets.py
python scripts/build.py
```

Image optimisation is necessary only when changing image assets. Python is a development tool and is not required on Hostinger. Avoid editing generated HTML independently because rebuilding replaces generated pages.

## Tests

With the preview server running in another terminal:

```powershell
npm ci
npm test
npm run lighthouse
```

Tests use installed Google Chrome. Lighthouse's Chrome path is configured for this Windows environment in `tests/lighthouse.mjs`; adjust it on another machine. Browser tests check all pages at desktop/tablet/mobile sizes, axe accessibility, metadata, structured data, links, images, responsive overflow, keyboard controls and fallback navigation without JavaScript. Reports are in `docs/`. Local preview emulates selected headers/redirects; it does not execute Apache rules.

## Hostinger package and requirements

```powershell
python scripts/package_site.py
```

This creates `dist/swiss-motors-hostinger.zip` containing only public website files. It is a local packaging step. After review and approval, back up the current site and database, then extract the ZIP contents directly into the site's `public_html` so `index.html` and `.htaccess` are at the document root. Use Hostinger hosting with Apache/LiteSpeed `.htaccess` support, an active TLS certificate and the `swissmotors.com.au` domain assigned to that document root. No Node/Python server or build command is needed on the host.

Remove or move the previous WordPress application out of the active document root as part of the separately approved deployment, after backup. Do not leave old PHP files or WordPress rewrite rules active beside the static site. Do not upload `node_modules`, source scripts, tests or audit snapshots; use the ZIP. The supplied `.htaccess` also blocks development folders if accidentally uploaded.

All six existing page URLs are preserved. The three former sitemap aliases redirect permanently to `/sitemap.xml`; 13 rules preserve old WordPress URLs and resized variants for supplied photos. Production rules enforce HTTPS and the non-www domain and normalise explicit `index.html` URLs. Missing paths use the custom 404 with an actual 404 status. Security headers and caching/compression are included. HSTS is left to the host once TLS/domain configuration has been verified.

## Git and production deployment

The source repository is initialised on `main`. `.gitignore` excludes credentials, local configuration, browser/Lighthouse reports, snapshots, generated ZIPs and backups. Original supplied assets and the source metadata required for rebuilding are retained. Test reports remain available locally and can be regenerated.

The user has approved pushing and deploying, but the destination repository and Hostinger connection details must be supplied before proceeding. Add only the provided remote URL, inspect any existing remote history, and push without force-overwriting it. No credentials belong in the remote URL or repository.

Before deployment, back up the existing Hostinger `public_html`, including hidden files, outside the public document root; verify that the archive can be read and record its location. For the existing WordPress site, also obtain a database backup so the previous site can be fully restored. Keep backup files out of Git. Deploy only the public files from `dist/swiss-motors-hostinger.zip`, not the development repository. Record the deployed commit and document root.

The domain, DNS and email configuration must remain unchanged. After deployment, verify HTTPS, SSL, old routes, redirects, headers, every page and asset, contact links, sitemap, robots.txt and the actual 404 response. Run Lighthouse against the live domain. If hosting configuration prevents deployment under these constraints, stop and report it.

## Manual launch items

- Confirm the existing hosting document root in hPanel. Do not change domain, DNS, nameservers or email settings, including MX, SPF, DKIM and DMARC records.
- Verify TLS covers the bare and www domains before activating redirects; test both HTTP and HTTPS.
- After the approved upload, check `.htaccess` processing, redirects, 404 status, headers and compression on Hostinger. Clear any Hostinger/CDN cache.
- Submit `https://swissmotors.com.au/sitemap.xml` in the existing Search Console property. Verify production canonical URLs and structured data with Google's tools.
- Review `docs/CONTENT-SOURCES.md` for excluded conflicting claims and optional missing information. Confirm public holiday hours and the workshop's internal privacy practices before publication.

No DNS changes, Git push or Hostinger deployment has been performed.
