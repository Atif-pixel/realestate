
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { createServer } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');

function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function setMeta(html, attribute, key, content) {
  const matcher = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=["']${escapeRegex(key)}["'])[^>]*>`,
    'gi',
  );

  html = html.replace(matcher, '');

  const tag = `<meta ${attribute}="${key}" content="${escapeHTML(content)}">`;

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function setCanonical(html, url) {
  html = html.replace(
    /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi,
    '',
  );

  const tag = `<link rel="canonical" href="${escapeHTML(url)}">`;

  return html.replace('</head>', `  ${tag}\n</head>`);
}

function setStructuredData(html, structuredData) {
  html = html.replace(
    /<script\b[^>]*id=["']wise-foxx-structured-data["'][^>]*>[\s\S]*?<\/script>/gi,
    '',
  );

  const json = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  const tag = `<script type="application/ld+json" id="wise-foxx-structured-data">${json}</script>`;

  return html.replace('</head>', `  ${tag}\n</head>`);
}


function setPageMetadata(html, metadata, siteUrl) {
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHTML(metadata.title)}</title>`,
  );

  html = setMeta(html, 'name', 'description', metadata.description);

  html = setMeta(html, 'property', 'og:title', metadata.title);
  html = setMeta(html, 'property', 'og:description', metadata.description);
  html = setMeta(html, 'property', 'og:url', `${siteUrl}${metadata.path}`);
  html = setMeta(html, 'property', 'og:type', 'website');
  html = setMeta(html, 'property', 'og:site_name', 'WISE FOXX REALTY');

  html = setMeta(html, 'name', 'twitter:card', 'summary');
  html = setMeta(html, 'name', 'twitter:title', metadata.title);
  html = setMeta(html, 'name', 'twitter:description', metadata.description);

  html = setCanonical(html, `${siteUrl}${metadata.path}`);

  return html;
}

async function generatePages() {
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run the Vite build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');

  if (!/<div id="root"\s*>\s*<\/div>/i.test(template)) {
    throw new Error('Could not find the empty React root in dist/index.html.');
  }

  const vite = await createServer({
    configFile: path.join(rootDir, 'vite.config.ts'),
    server: {
      middlewareMode: true,
    },
    appType: 'custom',
  });

  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
    const { pageSEO, SITE_URL, getStructuredData } =
    await vite.ssrLoadModule('/src/seo/seo.ts');

    for (const [pageName, metadata] of Object.entries(pageSEO)) {
      const appHTML = renderToString(
        React.createElement(
          MemoryRouter,
          { initialEntries: [metadata.path] },
          React.createElement(App),
        ),
      );

      let pageHTML = template.replace(
        /<div id="root"\s*>\s*<\/div>/i,
        `<div id="root">${appHTML}</div>`,
      );

      pageHTML = setPageMetadata(pageHTML, metadata, SITE_URL);
      pageHTML = setStructuredData(
      pageHTML,
      getStructuredData(pageName),
      );

      const outputPath =
        metadata.path === '/'
          ? templatePath
          : path.join(distDir, metadata.path.slice(1), 'index.html');

      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.writeFileSync(outputPath, pageHTML, 'utf8');

      console.log(`Generated: ${metadata.path} (${pageName})`);
    }

    console.log('\nAll page HTML files generated successfully.');
  } finally {
    await vite.close();
  }
}

generatePages().catch((error) => {
  console.error('HTML generation failed:', error);
  process.exitCode = 1;
});
