// One pass over every article: links go to their current address, and local images get
// their real dimensions so the page doesn't jump while they load.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { visit } from 'unist-util-visit';
import { resolveLink } from './own-links.mjs';

const sizes = new Map();

/** Width and height of an image in public/, or null. */
export async function sizeOf(src) {
  if (!sizes.has(src)) {
    const file = path.join(process.cwd(), 'public', decodeURIComponent(src));
    sizes.set(src, fs.existsSync(file)
      ? sharp(file).metadata().then(({ width, height, pageHeight, orientation }) => {
          const real = pageHeight ?? height;
          return orientation >= 5 ? { width: real, height: width } : { width, height: real };
        })
      : Promise.resolve(null));
  }
  return sizes.get(src);
}

export default function rehypeArticle() {
  return async tree => {
    const images = [];
    visit(tree, node => {
      if (node.type === 'raw') {
        // A heading written as HTML becomes a real one, so it reaches the contents list.
        const heading = node.value.match(/^<h2 id="([^"]+)">([^<]+)<\/h2>\s*$/);
        if (heading) {
          Object.assign(node, { type: 'element', tagName: 'h2', properties: { id: heading[1] }, children: [{ type: 'text', value: heading[2] }] });
          delete node.value;
          return;
        }
        node.value = node.value
          .replace(/<iframe(?![^>]*\sloading=)/g, '<iframe loading="lazy"')
          .replace(/(<a\s[^>]*?href=")([^"]+)(")/g, (_, before, href, after) => before + resolveLink(href) + after);
        return;
      }
      if (node.type !== 'element') return;
      if (node.tagName === 'a' && typeof node.properties.href === 'string') {
        node.properties.href = resolveLink(node.properties.href);
      }
      if (node.tagName === 'img') images.push(node);
    });
    await Promise.all(images.map(async (node, index) => {
      const src = String(node.properties.src ?? '');
      if (src.startsWith('/')) {
        const size = await sizeOf(src);
        if (size) Object.assign(node.properties, size);
      }
      node.properties.decoding = 'async';
      if (index > 0) node.properties.loading = 'lazy';
    }));
  };
}
