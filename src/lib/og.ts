// Social preview images: the title in the site's own type above the line, with one mark in orange.
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { barsIn, part, years } from './timeline';
import { year } from './dates';

const font = (name: string) => fs.readFile(path.join(process.cwd(), 'node_modules/@fontsource', name));
const fonts = await Promise.all([
  { name: 'Literata', weight: 600, file: 'literata/files/literata-latin-600-normal.woff' },
  { name: 'Literata', weight: 600, file: 'literata/files/literata-latin-ext-600-normal.woff' },
  { name: 'Instrument Sans', weight: 600, file: 'instrument-sans/files/instrument-sans-latin-600-normal.woff' },
  { name: 'JetBrains Mono', weight: 400, file: 'jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff' },
].map(async ({ name, weight, file }) => ({ name, weight: weight as 400 | 600, style: 'normal' as const, data: await font(file) })));

const ink = '#0e0e10', gray = '#5b5b61', axis = '#8f8f97', mark = '#d63a0f';
const W = 1200, MARGIN = 72, LINE = W - 2 * MARGIN;
const x = (date: Date) => (year(date) - years[0] + part(date)) / years.length * LINE;

function line(at?: Date) {
  const unit = LINE / years.length;
  const bars = years.flatMap((y, i) => barsIn(y).map(bar =>
    `<rect x="${((i + bar.from) * unit + (bar.starts ? 3 : 0)).toFixed(1)}" y="${bar.lane ? 74 : 54}" width="${((bar.to - bar.from) * unit - (bar.starts ? 3 : 0) + .5).toFixed(1)}" height="8" fill="${ink}"/>`)).join('');
  const here = at ? `<rect x="${(x(at) - 4).toFixed(1)}" y="0" width="8" height="48" fill="${mark}"/>` : '';
  return `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${LINE}" height="84"><rect y="57" width="${LINE}" height="2" fill="${axis}"/>${bars}${here}</svg>`).toString('base64')}`;
}

// The fonts have no emoji. Two of them stand for a word; the others are decoration.
const plain = (title: string) => title.replaceAll('🍅', 'Pomodoro').replaceAll('💰', 'money').replace(/\s*\p{Extended_Pictographic}\uFE0F?/gu, '').trim();

const box = (style: object, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

/** `serif` for an article, sans for a page of the site. */
export async function ogImage({ title, detail, date, serif = false }: { title: string; detail?: string; date?: Date; serif?: boolean }) {
  const text = plain(title);
  const size = text.length > 95 ? 52 : text.length > 60 ? 62 : text.length > 32 ? 74 : 92;
  const svg = await satori(box({ boxSizing: 'border-box', width: W, height: 630, padding: `60px ${MARGIN}px 54px`, background: '#fff', flexDirection: 'column', justifyContent: 'space-between' }, [
    box({ justifyContent: 'space-between', fontSize: 28 }, [
      box({ fontFamily: 'Instrument Sans', fontWeight: 600, color: ink, letterSpacing: '-.01em' }, 'Tim Metz'),
      box({ fontFamily: 'JetBrains Mono', fontSize: 24, color: gray }, detail ?? ''),
    ]),
    box({ fontFamily: serif ? 'Literata' : 'Instrument Sans', fontWeight: 600, fontSize: size, lineHeight: 1.06, letterSpacing: serif ? '-.025em' : '-.035em', color: ink, maxWidth: 1040 }, text),
    { type: 'img', props: { src: line(date), width: LINE, height: 84 } },
  ]) as never, { width: W, height: 630, fonts });
  return new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true, colors: 64 }).toBuffer());
}
