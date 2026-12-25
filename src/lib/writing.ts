import { getCollection, type CollectionEntry } from 'astro:content';
import { selected } from '../data/selected';
import { series, type Series } from '../data/series';
import { year } from './dates';
import type { Topic } from './topics';

export type Post = CollectionEntry<'writing'>;

export const allWriting = (await getCollection('writing', ({ data }) => !data.draft))
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));

const byId = new Map(allWriting.map(post => [post.id, post]));

export function getPost(id: string): Post {
  const post = byId.get(id);
  if (!post) throw new Error(`No writing entry "${id}"`);
  return post;
}

export const isHosted = (post: Post) => !post.data.originalUrl;
export const hrefOf = (post: Post) => post.data.originalUrl ?? `/writing/${post.id}/`;
export const summaryOf = (post: Post) => post.data.description ?? post.data.excerpt ?? '';

export const selectedWriting = selected.map(({ id, line }) => ({ post: getPost(id), line }));

export function byYear<T extends { data: { pubDate: Date } }>(posts: T[]): [number, T[]][] {
  const groups = new Map<number, T[]>();
  for (const post of posts) {
    const key = year(post.data.pubDate);
    groups.set(key, [...(groups.get(key) ?? []), post]);
  }
  return [...groups].sort(([a], [b]) => b - a);
}

export const onTopic = (topic: Topic) => allWriting.filter(post => post.data.topics.includes(topic));

export function seriesOf(post: Post): { series: Series; part: number; posts: Post[] } | undefined {
  const found = series.find(item => item.ids.includes(post.id));
  if (!found) return;
  return { series: found, part: found.ids.indexOf(post.id) + 1, posts: found.ids.map(getPost) };
}

/** Three pieces a reader of this one may want next: same main topic, nearest in time, selected first. */
export function related(post: Post, count = 3): Post[] {
  const inSeries = new Set(seriesOf(post)?.series.ids ?? []);
  const picks = new Set(selected.map(item => item.id));
  const distance = (other: Post) => Math.abs(other.data.pubDate.getTime() - post.data.pubDate.getTime());
  const score = (other: Post) =>
    (other.data.topics[0] === post.data.topics[0] ? 0 : 2) + (picks.has(other.id) ? 0 : 1);
  return allWriting
    .filter(other => other.id !== post.id && !other.data.minor && isHosted(other) && !inSeries.has(other.id)
      && other.data.topics.some(topic => post.data.topics.includes(topic)))
    .sort((a, b) => score(a) - score(b) || distance(a) - distance(b))
    .slice(0, count);
}

/** Stands above articles that offer what Saent no longer has; the name Lifeline and a link follow it. */
export const saentNote = 'Saent ended in 2025. The button, app, and community mentioned here are no longer available; the software continues as';

export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? '').replace(/!\[[^\]]*\]\([^)]*\)|\]\([^)]*\)|<[^>]+>/g, ' ').split(/\s+/).length / 230));
