import { getCollection } from 'astro:content';
import { allWriting, hrefOf, isHosted } from './writing';

export type TimelineKind = 'work' | 'project' | 'writing' | 'media';

export interface TimelineItem {
  kind: TimelineKind;
  title: string;
  /** Role at work, publication for media. */
  detail?: string;
  href?: string;
  external?: boolean;
  start: Date;
  /** Set for work and projects that ended. */
  end?: Date;
  /** True for work and projects that are still going. */
  ongoing?: boolean;
  /** How much of `start` the source supports. */
  precision: 'day' | 'month' | 'year';
}

const [projects, work, media] = await Promise.all([
  getCollection('projects'), getCollection('work'), getCollection('media'),
]);

export const mediaDate = (date: string) => new Date(`${date}${'-01'.repeat(3 - date.split('-').length)}T00:00:00Z`);

const items: TimelineItem[] = [
  ...work.map(({ data }): TimelineItem => ({
    kind: 'work', title: data.company, detail: data.title, start: data.startDate, end: data.endDate,
    ongoing: !data.endDate, precision: 'month',
  })),
  ...projects.map(({ id, data }): TimelineItem => ({
    kind: 'project', title: data.title, detail: data.description, href: `/projects/${id}/`,
    start: data.startDate, end: data.endDate, ongoing: data.status === 'active', precision: 'month',
  })),
  ...allWriting.map((post): TimelineItem => ({
    kind: 'writing', title: post.data.title, href: hrefOf(post), external: !isHosted(post),
    start: post.data.pubDate, precision: 'day',
  })),
  ...media.map(({ data }): TimelineItem => ({
    kind: 'media', title: data.title, detail: data.publication, href: data.url, external: true,
    start: mediaDate(data.date), precision: (['year', 'month', 'day'] as const)[data.date.split('-').length - 1],
  })),
];

export const timeline = items.sort((a, b) => b.start.getTime() - a.start.getTime() || a.title.localeCompare(b.title));
export const firstYear = Math.min(...items.map(item => item.start.getUTCFullYear()));
export const lastYear = Math.max(...items.map(item => item.start.getUTCFullYear()));
export const lineYears = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
