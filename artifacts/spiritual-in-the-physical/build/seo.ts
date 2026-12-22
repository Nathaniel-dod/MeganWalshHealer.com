import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { LEGAL_PAGES, renderLegalPage } from './legal-pages';
import { BLOG_POSTS, type BlogPost } from '../src/data/blog-posts';

// User-approved canonical domain for the Cloudflare launch.
export const SITE_ORIGIN = 'https://meganwalshhealer.com';
const TITLE = 'Megan Walsh | Spiritual in the Physical, Toledo, Ohio & Online';
const DESCRIPTION = 'Reiki, palm readings, Wolfe Non Surgical bodywork and CellSonic sessions in Toledo, Ohio, plus online tarot, mediumship and Perfect Day consults.';
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
const url = (base: string, suffix = '') => new URL(`${base}${suffix}`, SITE_ORIGIN).href;

function graph(base: string) {
  const home = url(base);
  const business = `${home}#organization`;
  const person = `${home}#megan-walsh`;
  const services = [
    ['Wolfe Non Surgical', false], ['CellSonic Regeneration', false],
    ['Perfect Day Consults', true], ['Reiki Healing', false], ['Palm Readings', false],
    ['Intuitive Tarot Readings', true], ['Mediumship Readings', true], ['Ordained Ministry', false],
  ] as const;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': business, name: 'Spiritual in the Physical', url: home, logo: url(base, 'logo.png'), founder: { '@id': person }, areaServed: { '@type': 'City', name: 'Toledo, Ohio' } },
      { '@type': 'Person', '@id': person, name: 'Megan Walsh', url: `${home}#about`, image: url(base, 'meghan-walsh.jpg'), worksFor: { '@id': business }, jobTitle: 'Spiritual practitioner and ordained minister' },
      { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: 'Spiritual in the Physical', publisher: { '@id': business }, inLanguage: 'en-US' },
      { '@type': 'WebPage', '@id': `${home}#webpage`, url: home, name: TITLE, description: DESCRIPTION, isPartOf: { '@id': `${home}#website` }, about: { '@id': person }, primaryImageOfPage: { '@type': 'ImageObject', url: url(base, 'hero-celestial.png'), width: 1024, height: 576 } },
      ...services.map(([name, online], i) => ({
        '@type': 'Service', '@id': `${home}#service-${i + 1}`, name,
        provider: { '@id': business }, url: `${home}#services`,
        ...(online
          ? { availableChannel: { '@type': 'ServiceChannel', name: 'Online service', serviceUrl: `${home}#contact` } }
          : { areaServed: { '@type': 'City', name: 'Toledo, Ohio', description: 'Toledo, Ohio and nearby communities' } }),
      })),
    ],
  };
}

export function seoHead(base: string, page?: (typeof LEGAL_PAGES)[number]) {
  const canonical = url(base, page ? `${page.path}/` : '');
  const title = page ? `${page.title} | Spiritual in the Physical` : TITLE;
  const description = page?.description ?? DESCRIPTION;
  const image = url(base, 'hero-celestial.png');
  const schema = page ? {
    '@context': 'https://schema.org', '@type': 'WebPage', url: canonical,
    name: title, description, inLanguage: 'en-US',
    isPartOf: { '@type': 'WebSite', name: 'Spiritual in the Physical', url: url(base) },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: url(base) },
      { '@type': 'ListItem', position: 2, name: page.title, item: canonical },
    ] },
  } : graph(base);
  return `<title>${escape(title)}</title>${page ? '' : '\n<meta name="google-site-verification" content="UJXgsj9ExnmUIRsT-917cVBUpM7tM_Um6c2JweDg-UA" />'}
<meta name="description" content="${escape(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#25274f">
<meta name="author" content="Megan Walsh">
<link rel="canonical" href="${escape(canonical)}">
<meta property="og:site_name" content="Spiritual in the Physical">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${escape(canonical)}">
<meta property="og:image" content="${escape(image)}">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="576">
<meta property="og:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${escape(image)}">
<meta name="twitter:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
<script type="application/ld+json">${json(schema)}</script>`;
}

export function blogIndexHead(base: string) {
  const canonical = url(base, 'blog/');
  const title = 'Blog | Spiritual in the Physical — Megan Walsh';
  const description =
    'Practical notes on Reiki, bodywork, spiritual readings and preparing for your sessions with Megan Walsh in Toledo, Ohio and online.';
  const image = url(base, 'hero-celestial.png');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${canonical}#blog`,
        url: canonical,
        name: 'Spiritual in the Physical Blog',
        description,
        inLanguage: 'en-US',
        publisher: { '@type': 'Organization', name: 'Spiritual in the Physical', url: url(base) },
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: url(base, `blog/${post.slug}/`),
          datePublished: post.date,
          author: { '@type': 'Person', name: post.author },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: url(base) },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: canonical },
        ],
      },
    ],
  };
  return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#25274f">
<meta name="author" content="Megan Walsh">
<link rel="canonical" href="${escape(canonical)}">
<meta property="og:site_name" content="Spiritual in the Physical">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${escape(canonical)}">
<meta property="og:image" content="${escape(image)}">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="576">
<meta property="og:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${escape(image)}">
<meta name="twitter:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
<script type="application/ld+json">${json(schema)}</script>`;
}

export function blogPostHead(base: string, post: BlogPost) {
  const canonical = url(base, `blog/${post.slug}/`);
  const blogUrl = url(base, 'blog/');
  const image = url(base, 'hero-celestial.png');
  const graphNodes: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'en-US',
      image: { '@type': 'ImageObject', url: image, width: 1024, height: 576 },
      author: { '@type': 'Person', name: post.author, url: `${url(base)}#about` },
      publisher: {
        '@type': 'Organization',
        name: 'Spiritual in the Physical',
        url: url(base),
        logo: { '@type': 'ImageObject', url: url(base, 'logo.png') },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: url(base) },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
      ],
    },
  ];
  if (post.faqs && post.faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }
  const schema = { '@context': 'https://schema.org', '@graph': graphNodes };
  return `<title>${escape(post.metaTitle)}</title>
<meta name="description" content="${escape(post.metaDescription)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#25274f">
<meta name="author" content="${escape(post.author)}">
<link rel="canonical" href="${escape(canonical)}">
<meta property="og:site_name" content="Spiritual in the Physical">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="article">
<meta property="article:published_time" content="${escape(post.date)}">
<meta property="article:author" content="${escape(post.author)}">
<meta property="og:title" content="${escape(post.metaTitle)}">
<meta property="og:description" content="${escape(post.metaDescription)}">
<meta property="og:url" content="${escape(canonical)}">
<meta property="og:image" content="${escape(image)}">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="576">
<meta property="og:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(post.metaTitle)}">
<meta name="twitter:description" content="${escape(post.metaDescription)}">
<meta name="twitter:image" content="${escape(image)}">
<meta name="twitter:image:alt" content="Celestial clouds and a luminous figure — Spiritual in the Physical">
<link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
<script type="application/ld+json">${json(schema)}</script>`;
}

export function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  let rendered = '';
  let intakeRendered = '';
  let blogIndexRendered = '';
  const blogPostRendered = new Map<string, string>();
  const intakeHead = () => `<title>Perfect Day Consult Intake | Megan Walsh</title>
<meta name="description" content="Client intake questionnaire for a Perfect Day consultation with Megan Walsh.">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#25274f">
<link rel="icon" type="image/svg+xml" href="${config.base}favicon.svg">`;
  const robots = () => `User-agent: *\nAllow: /\nSitemap: ${url(config.base, 'sitemap.xml')}\n`;
  const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'blog/', ...BLOG_POSTS.map(p => `blog/${p.slug}/`), ...LEGAL_PAGES.map(p => `${p.path}/`)].map(p => `<url><loc>${escape(url(config.base, p))}</loc></url>`).join('')}</urlset>`;
  return {
    name: 'site-seo-and-static-legal',
    configResolved(resolved) { config = resolved; },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '/').split('?')[0];
        if (pathname === `${config.base}consult-intake/` || pathname === `${config.base}consult-intake`) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('Referrer-Policy', 'no-referrer');
        }
        const page = LEGAL_PAGES.find(p => pathname === `${config.base}${p.path}/` || pathname === `${config.base}${p.path}`);
        let body: string;
        let type = 'text/html; charset=utf-8';
        if (page) body = renderLegalPage(page, seoHead(config.base, page), config.base);
        else if (pathname === `${config.base}sitemap.xml`) { body = sitemap(); type = 'application/xml; charset=utf-8'; }
        else if (pathname === `${config.base}robots.txt`) { body = robots(); type = 'text/plain; charset=utf-8'; }
        else return next();
        res.statusCode = 200;
        res.setHeader('Content-Type', type);
        res.end(body);
      });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, context) {
        if (config.command === 'build' && !rendered) {
          // Render real React content at build time so the static Cloudflare
          // output is readable to crawlers without executing JavaScript.
          const { createServer } = await import('vite');
          const ssr = await createServer({
            configFile: false, root: config.root, base: config.base,
            cacheDir: path.join(config.root, 'node_modules/.vite-prerender'),
            server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom',
            resolve: { alias: { '@': path.join(config.root, 'src') }, dedupe: ['react', 'react-dom'] },
            esbuild: { jsx: 'automatic' },
          });
          try {
            const entry = await ssr.ssrLoadModule('/src/entry-server.tsx');
            rendered = entry.render();
            intakeRendered = entry.render('/consult-intake/');
            blogIndexRendered = entry.render('/blog/');
            for (const post of BLOG_POSTS) {
              blogPostRendered.set(post.slug, entry.render(`/blog/${post.slug}/`));
            }
          } finally { await ssr.close(); }
        }
        // Vite's SPA fallback rewrites context.path to /index.html in dev.
        const requestPath = (context.originalUrl || context.path).split('?')[0];
        const normalizedPath = requestPath.replace(/\/$/, '');
        const isIntake = normalizedPath.endsWith('/consult-intake');
        if (isIntake) return html.replace('<!-- SEO_HEAD -->', intakeHead());
        const isBlogIndex = normalizedPath === `${config.base.replace(/\/$/, '')}/blog`;
        if (isBlogIndex) return html.replace('<!-- SEO_HEAD -->', blogIndexHead(config.base));
        const matchedPost = BLOG_POSTS.find(
          (p) => normalizedPath === `${config.base.replace(/\/$/, '')}/blog/${p.slug}`,
        );
        if (matchedPost) return html.replace('<!-- SEO_HEAD -->', blogPostHead(config.base, matchedPost));
        return html.replace('<!-- SEO_HEAD -->', seoHead(config.base))
          .replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);
      },
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
      const homepage = bundle['index.html'];
      if (!homepage || homepage.type !== 'asset' || typeof homepage.source !== 'string' || !intakeRendered || !blogIndexRendered) {
        throw new Error('Could not generate the standalone pages.');
      }
      this.emitFile({
        type: 'asset', fileName: 'consult-intake/index.html',
        source: homepage.source.replace(seoHead(config.base), intakeHead())
          .replace(`<div id="root">${rendered}</div>`, `<div id="root">${intakeRendered}</div>`),
      });
      this.emitFile({
        type: 'asset', fileName: 'blog/index.html',
        source: homepage.source.replace(seoHead(config.base), blogIndexHead(config.base))
          .replace(`<div id="root">${rendered}</div>`, `<div id="root">${blogIndexRendered}</div>`),
      });
      for (const post of BLOG_POSTS) {
        const postHtml = blogPostRendered.get(post.slug);
        if (!postHtml) throw new Error(`Could not prerender blog post: ${post.slug}`);
        this.emitFile({
          type: 'asset', fileName: `blog/${post.slug}/index.html`,
          source: homepage.source.replace(seoHead(config.base), blogPostHead(config.base, post))
            .replace(`<div id="root">${rendered}</div>`, `<div id="root">${postHtml}</div>`),
        });
      }
      for (const page of LEGAL_PAGES) this.emitFile({
        type: 'asset', fileName: `${page.path}/index.html`,
        source: renderLegalPage(page, seoHead(config.base, page), config.base),
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
      this.emitFile({
        type: 'asset',
        fileName: '_redirects',
        source: [
          `${config.base}blog ${config.base}blog/ 301`,
          ...BLOG_POSTS.map(p => `${config.base}blog/${p.slug} ${config.base}blog/${p.slug}/ 301`),
          ...LEGAL_PAGES.map(p => `${config.base}${p.path} ${config.base}${p.path}/ 301`),
          `${config.base}consult-intake ${config.base}consult-intake/ 301`,
        ].join('\n') + '\n',
      });
      this.emitFile({
        type: 'asset', fileName: '_headers',
        source: [`${config.base}consult-intake`, `${config.base}consult-intake/*`].map(p =>
          `${p}\n  X-Robots-Tag: noindex, nofollow, noarchive\n  Referrer-Policy: no-referrer\n  Cache-Control: no-store\n  X-Content-Type-Options: nosniff\n`).join('\n'),
      });
      },
    },
  };
}
