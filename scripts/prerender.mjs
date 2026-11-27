import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const dist = 'dist'
const temporary = await mkdtemp(join(process.cwd(), 'node_modules/.prerender-'))
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

try {
  await build({
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: temporary,
      copyPublicDir: false,
    },
  })
  const { paths, render, getSeo, origin, organization, demoPortfolioEnabled } =
    await import(pathToFileURL(join(temporary, 'entry-server.js')).href)
  if (!demoPortfolioEnabled) {
    await rm(join(dist, 'images', 'projects', 'demo'), {
      recursive: true,
      force: true,
    })
  }
  const template = await readFile(join(dist, 'index.html'), 'utf8')

  for (const path of paths) {
    const seo = getSeo(path)
    const metadata = [
      `<title>${escape(seo.title)}</title>`,
      `<meta name="description" content="${escape(seo.description)}">`,
      `<meta name="robots" content="${seo.indexable ? 'index, follow' : 'noindex, follow'}">`,
      `<meta property="og:title" content="${escape(seo.title)}">`,
      `<meta property="og:description" content="${escape(seo.description)}">`,
      `<meta property="og:url" content="${escape(seo.canonical ?? '')}">`,
      `<meta property="og:image" content="${escape(seo.image)}">`,
      `<meta property="og:image:alt" content="${escape(seo.imageAlt)}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:locale" content="id_ID">',
      '<meta property="og:site_name" content="PT Afandi Putra">',
      seo.canonical
        ? `<script type="application/ld+json">${JSON.stringify(organization).replaceAll('<', '\\u003c')}</script>`
        : '',
      seo.canonical
        ? `<link rel="canonical" href="${escape(seo.canonical)}">`
        : '',
    ].join('\n    ')
    const html = template
      .replace(
        /<!--site-head-start-->[\s\S]*?<!--site-head-end-->/,
        () => metadata,
      )
      .replace(
        '<div id="root"></div>',
        () => `<div id="root">${render(path)}</div>`,
      )
    const output =
      path === '/404' ? join(dist, '404.html') : join(dist, path, 'index.html')
    await mkdir(dirname(output), { recursive: true })
    await writeFile(output, html)
  }

  const sitemap = paths
    .filter((path) => getSeo(path).indexable)
    .map((path) => `  <url><loc>${escape(getSeo(path).canonical)}</loc></url>`)
    .join('\n')
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
  )
  await writeFile(
    join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
  )
} finally {
  await rm(temporary, { recursive: true, force: true })
}
