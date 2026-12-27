# Harshit Joshi | Portfolio

One-page portfolio built with React, Vite and GSAP.

## Run it

Needs Node 20.19+ or 22.12+.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # makes the dist folder to put online
npm run preview  # shows the built site
npm run lint
```

## Change it

- **Text and links:** `src/data/site.js`
- **Resume:** replace `public/resume.pdf` and keep the name.
- **Colors, sizes and spacing:** `src/index.css`
- **Pictures:** `src/art`
- **Sections and their animations:** one file each in `src/components`

Visitors who ask their device for reduced motion get the same page without the animations.

## Search and sharing

`npm run build` also writes the page's text into `dist/index.html` (`scripts/prerender.js`), so that Google and
link previews can read it, and adds the structured data, `robots.txt` and `sitemap.xml`.

- Words for Google: `seo` in `src/data/site.js`. Picture for shared links: `public/share.png` (1200 x 630).
- With a custom domain, set `siteUrl` in `src/data/site.js`. On Vercel or Netlify the address is found by itself.
- Once the site is online, add it in Google Search Console and submit `sitemap.xml`.

## Put it online

Cloudflare builds and publishes every push to `main`. Its settings are in `wrangler.jsonc`:
build command `npm run build`, deploy command `npx wrangler deploy`.
