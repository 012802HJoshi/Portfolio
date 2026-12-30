// Runs after "vite build". Writes each page's text into its own HTML file in dist, so that Google and link
// previews can read it without running JavaScript, and adds the search tags, robots.txt and sitemap.xml.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const dist = new URL('../dist/', import.meta.url)
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  ssr: { noExternal: ['gsap', '@gsap/react'] },
})
const site = await vite.ssrLoadModule('/src/data/site.js')
const { render, renderHire } = await vite.ssrLoadModule('/src/prerender.jsx')
const homeBody = render()
const hireBody = renderHire()
await vite.close()

const { seo, hire } = site
const env = process.env
const hosted = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : env.NETLIFY && env.URL
const url = (env.SITE_URL || site.siteUrl || hosted || '').replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (kind, name, content) => `<meta ${kind}="${name}" content="${escape(content)}" />`

const person = {
  '@type': 'Person',
  ...(url && { '@id': `${url}/#person`, url: `${url}/` }),
  name: 'Harshit Joshi',
  jobTitle: seo.jobTitle,
  description: seo.description,
  email: `mailto:${site.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dehradun',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  knowsAbout: seo.knowsAbout,
  sameAs: site.profiles.map((profile) => profile.href),
}
const homeData = [
  { '@type': 'ProfilePage', name: seo.title, dateModified: today, ...(url && { url: `${url}/` }), mainEntity: person },
  ...(url ? [{ '@type': 'WebSite', name: 'Harshit Joshi', url: `${url}/` }] : []),
]
const hireData = [
  { '@type': 'WebPage', name: hire.title, description: hire.description, ...(url && { url: url + hire.path }), about: person },
  ...(url
    ? [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Harshit Joshi', item: `${url}/` },
            { '@type': 'ListItem', position: 2, name: 'Hire Me', item: url + hire.path },
          ],
        },
      ]
    : []),
]

const assets = await readdir(new URL('assets/', dist))
const font = assets.find((name) => /^rethink-sans-latin-wght-normal.*\.woff2$/.test(name))
const css = assets.find((name) => name.endsWith('.css'))
const styles = await readFile(new URL(`assets/${css}`, dist), 'utf8')

const headFor = ({ path, type, title, description, graph }) =>
  [
    meta('name', 'description', description),
    meta('name', 'author', 'Harshit Joshi'),
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    meta('property', 'og:type', type),
    meta('property', 'og:site_name', 'Harshit Joshi'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', url + seo.image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', seo.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...(url ? [`<link rel="canonical" href="${escape(url + path)}" />`, meta('property', 'og:url', url + path)] : []),
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

const template = await readFile(new URL('index.html', dist), 'utf8')
const pages = [
  { path: '/', type: 'profile', title: seo.title, description: seo.description, graph: homeData, body: homeBody },
  {
    path: hire.path,
    type: 'website',
    title: hire.title,
    description: hire.description,
    graph: hireData,
    body: hireBody,
    // Only text and links, so it needs no JavaScript.
    still: true,
  },
]

for (const page of pages) {
  let html = template
  const put = (from, to) => {
    if (!html.match(from)) throw new Error(`dist/index.html has no ${from}`)
    html = html.replace(from, () => to)
  }
  put(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
  put('<!--seo-->', headFor(page))
  // The styles are small, so they go in the page and nothing has to load before the first paint.
  put(/<link rel="stylesheet"[^>]*>/, `<style>${styles}</style>`)
  if (page.still) {
    put(/<script type="module"[^>]*><\/script>/, '')
    html = html.replace(/<link rel="modulepreload"[^>]*>/g, '')
  }
  put('<div id="root"></div>', `<div id="root">${page.body}</div>`)
  const folder = new URL(`.${page.path}`, dist)
  await mkdir(folder, { recursive: true })
  await writeFile(new URL('index.html', folder), html)
}

await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`)
if (url) {
  const entries = pages.map((page) => `  <url><loc>${url}${page.path}</loc><lastmod>${today}</lastmod></url>\n`).join('')
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}</urlset>\n`,
  )
  console.log(`Prerendered ${pages.length} pages for ${url}`)
} else {
  console.warn('Prerendered, but the site has no address yet: set siteUrl in src/data/site.js to get the sitemap and canonical link.')
}
