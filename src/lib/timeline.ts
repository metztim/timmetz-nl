// The line: every job, project, article, and appearance as something a component can place on a year.
import { getCollection } from 'astro:content';
import { selected } from '../data/selected';
import { year } from './dates';
import { allWriting, hrefOf, isHosted } from './writing';

const [projectEntries, workEntries, mediaEntries] = await Promise.all([
  getCollection('projects'), getCollection('work'), getCollection('media'),
]);
const nextDay = (date: Date) => new Date(date.getTime() + 86_400_000);
const byStart = (a: { start: Date }, b: { start: Date }) => a.start.getTime() - b.start.getTime();
const now = new Date();
const tonight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));

/** Where in its year a date falls, from 0 (1 January) to 1 (31 December). */
export function part(date: Date) {
  const from = Date.UTC(year(date), 0, 1);
  return (date.getTime() - from) / (Date.UTC(year(date) + 1, 0, 1) - from);
}

/* Work */
export interface Job { company: string; short: string; title: string; place?: string; start: Date; end: Date; endDate?: Date }

export const jobs: Job[] = workEntries.map(({ data }) => ({
  company: data.company,
  short: data.company.replace(' Technologies', ''),
  title: data.title,
  place: data.location?.split(/,| \(/)[0],
  start: data.startDate,
  // The first moment the job is over, so a bar can run up to it.
  end: data.endDate ? nextDay(data.endDate) : tonight,
  endDate: data.endDate,
})).sort(byStart);

// A job has the main line to itself until a newer one starts; then it moves to the lane below.
const stretches = jobs.flatMap(job => {
  const newer = jobs.find(other => other.start > job.start && other.start < job.end);
  const main = { job, from: job.start, to: newer?.start ?? job.end, lane: 0 as 0 | 1, first: true };
  return newer ? [main, { job, from: newer.start, to: job.end, lane: 1 as 0 | 1, first: false }] : [main];
});

export interface Bar { job: Job; from: number; to: number; lane: 0 | 1; starts: boolean; forks: boolean }

export const barsIn = (y: number): Bar[] => stretches.flatMap(({ job, from, to, lane, first }) => {
  const a = year(from) < y ? 0 : year(from) > y ? 1 : part(from);
  const b = year(to) > y ? 1 : year(to) < y ? 0 : part(to);
  const begins = year(from) === y;
  return b > a ? [{ job, from: a, to: b, lane, starts: begins && first, forks: begins && !first }] : [];
});

/* Projects */
export const projects = projectEntries.map(({ id, data }) => ({
  id, ...data, start: data.startDate, href: `/projects/${id}/`,
})).sort((a, b) => byStart(a, b) || a.sortOrder - b.sortOrder);

/* Writing and media */
export const mediaDate = (date: string) => new Date(`${date}${'-01'.repeat(3 - date.split('-').length)}T00:00:00Z`);
export const media = mediaEntries.map(({ id, data }) => ({ id, ...data, start: mediaDate(data.date) }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export interface Tick {
  id: string; kind: 'writing' | 'media'; title: string; date: string; at: number; month: number;
  href: string; external: boolean; words: number; minor: boolean;
}

const wordsIn = (text = '') => text.replace(/!\[[^\]]*\]\([^)]*\)|\]\([^)]*\)|<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const ticks: (Tick & { year: number })[] = [
  ...allWriting.map(post => ({
    id: post.id, kind: 'writing' as const, title: post.data.title, date: post.data.pubDate.toISOString().slice(0, 10),
    year: year(post.data.pubDate), at: part(post.data.pubDate), month: post.data.pubDate.getUTCMonth(),
    href: hrefOf(post), external: !isHosted(post), words: isHosted(post) ? wordsIn(post.body) : 0, minor: post.data.minor,
  })),
  // An appearance known only by its year is listed, but has no place on the line.
  ...media.filter(item => item.date.length > 4).map(item => ({
    id: item.id, kind: 'media' as const, title: item.title, date: item.date, year: year(item.start),
    at: part(item.start) + (item.date.length === 7 ? 0.04 : 0), month: item.start.getUTCMonth(),
    href: item.url, external: true, words: 0, minor: false,
  })),
].sort((a, b) => a.date.localeCompare(b.date));

export const ticksIn = (y: number): Tick[] => ticks.filter(tick => tick.year === y);

/** The few pieces to name under a year: selected ones first, then the longest. */
export function highlights(posts: typeof allWriting, count: number) {
  const picks = new Set(selected.map(item => item.id));
  return posts.filter(post => !post.data.minor)
    .sort((a, b) => Number(picks.has(b.id)) - Number(picks.has(a.id)) || wordsIn(b.body) - wordsIn(a.body))
    .slice(0, count)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

const starts = [...jobs, ...projects, ...media].map(item => year(item.start)).concat(allWriting.map(post => year(post.data.pubDate)));
export const firstYear = Math.min(...starts);
export const lastYear = Math.max(...starts, year(now));
export const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

/** The curve with which a job leaves the main line for the lane `drop` pixels below. */
export const forkPath = (drop: number) => `M0 2.5C12 2.5 4 ${drop + 2.5} 16 ${drop + 2.5}`;

/** Main job at a moment: the newest one running. */
export const jobAt = (date: Date) => jobs.findLast(job => job.start <= date && job.end > date);
