// Run after Astro's static build. No analytics, external requests or private archive access.
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
const root = 'dist';
const site = new URL('https://danimaldrums.github.io/MeridianCourtWebsite/');
const protectedRoutes = new Set(['archive/the-unindexed-record/', 'archive/the-return-address/', 'archive/registry/', 'archive/investigation/', 'archive/path-of-questions/']);
const pages = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name === 'index.html') pages.push(path);
  }
}
await walk(root);
if (!pages.length) throw new Error('No built pages found.');
const routes = new Map();
const urls = [];
const errors = [];
const warnings = new Set();
const decode = x => x.replaceAll('&amp;', '&').replaceAll('&#38;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
function attribute(tag, name) {
  const match = tag.match(new RegExp('(?:^|\\s)' + name + '=["\\x27]([^"\\x27]*)["\\x27]', 'i'));
  return match ? decode(match[1]) : undefined;
}
for (const file of pages) {
  const route = relative(root, file).split(sep).join('/').replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  const url = new URL(route, site);
  routes.set(route, html);
  const tags = html.match(/<meta\b[^>]*>|<link\b[^>]*>/gi) ?? [];
  const noindex = tags.some(tag => attribute(tag,'name') === 'robots' && /\bnoindex\b/i.test(attribute(tag,'content') ?? ''));
  if (protectedRoutes.has(route) && !noindex) errors.push('Protected route missing noindex: ' + route);
  if (!noindex) {
    const canonical = tags.find(tag => attribute(tag,'rel') === 'canonical');
    if (!canonical || attribute(canonical,'href') !== url.href) errors.push('Missing or incorrect canonical: ' + route);
    urls.push(url.href);
  }
}
for (const route of protectedRoutes) if (!routes.has(route)) errors.push('Expected investigation route missing: ' + route);
for (const [route, html] of routes) {
  // Inspect actual rendered anchors; ignore script strings, external platforms and query fragments.
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const tag of body.match(/<a\b[^>]*>/gi) ?? []) {
    const href = attribute(tag,'href');
    if (!href || href.startsWith('#')) continue;
    let url;
    try { url = new URL(href, new URL(route, site)); } catch { warnings.add(route + ': invalid URL ' + href); continue; }
    if (url.origin !== site.origin || !url.pathname.startsWith(site.pathname)) continue;
    const target = decodeURIComponent(url.pathname.slice(site.pathname.length));
    if (routes.has(target) || routes.has(target.replace(/\/$/, '')+'/')) continue;
    try { if ((await stat(join(root,target))).isFile()) continue; } catch {}
    warnings.add(route + ' → ' + href);
  }
}
for (const warning of warnings) console.warn('Link review:', warning);
if (errors.length) throw new Error(errors.join('\n'));
const escapeXml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.sort().map(url => '  <url><loc>'+escapeXml(url)+'</loc></url>').join('\n') + '\n</urlset>\n';
await writeFile(join(root,'sitemap.xml'), xml);
console.log('Site check: '+pages.length+' pages, '+urls.length+' indexable URLs, '+protectedRoutes.size+' protected/unindexed routes, '+warnings.size+' link review warning(s).');
