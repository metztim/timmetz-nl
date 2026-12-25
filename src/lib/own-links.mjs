// Articles written between 2014 and 2026 link to each other at the addresses they had
// at the time: Medium, saent.com, saentproductivity.com. Those pages now live here, so
// their links are resolved while the page is built. The Markdown stays as it was written.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const writingDir = path.join(root, 'src/content/writing');

const mediumId = url => url.split(/[?#]/)[0].replace(/\/$/, '').split(/[-/]/).pop();

const hosted = new Set();
const byMediumId = new Map();
const pointers = new Map();
for (const file of fs.readdirSync(writingDir).filter(name => name.endsWith('.md'))) {
  const slug = file.slice(0, -3);
  const front = fs.readFileSync(path.join(writingDir, file), 'utf8').split('\n---')[0];
  const field = name => front.match(new RegExp(`^${name}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1].trim();
  const original = field('originalUrl');
  if (original) pointers.set(slug, original);
  else hosted.add(slug);
  const medium = field('mediumUrl');
  if (medium) byMediumId.set(mediumId(medium), slug);
}

const archived = JSON.parse(fs.readFileSync(path.join(root, 'src/data/archived-links.json'), 'utf8'));

const SAENT_HOSTS = /^(www\.)?(saent\.com|getsaent\.com|saentproductivity\.com)$|^download\.saent\.com$/;

/** Returns the best current address for a link found in an article. */
export function resolveLink(href) {
  if (href.startsWith('/')) return withSlash(href);
  if (archived[href]) return archived[href];
  let url;
  try { url = new URL(href); } catch { return href; }
  if (!/^https?:$/.test(url.protocol)) return href;

  if (/(^|\.)timmetz\.nl$/.test(url.hostname)) return withSlash(url.pathname + url.search + url.hash);
  if (/(^|\.)medium\.com$/.test(url.hostname)) {
    const slug = byMediumId.get(mediumId(href));
    return slug ? `/writing/${slug}/` : href;
  }
  if (SAENT_HOSTS.test(url.hostname.replace(/\.$/, ''))) {
    const slug = url.pathname.replace(/\/$/, '').split('/').pop();
    if (hosted.has(slug)) return `/writing/${slug}/${url.hash}`;
    if (pointers.has(slug)) return pointers.get(slug);
    return '/projects/saent/';
  }
  return href;
}

/** Internal page links end in a slash, the address Cloudflare serves without a redirect. */
export function withSlash(href) {
  const [, pathname, rest] = href.match(/^([^?#]*)(.*)$/);
  if (pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname)) return href;
  return `${pathname}/${rest}`;
}
