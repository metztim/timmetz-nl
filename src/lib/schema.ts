// Structured data (schema.org) for search engines and AI agents.
import { isoDay } from './dates';
import { jobs } from './timeline';
import { summaryOf, type Post } from './writing';

export const SITE = 'https://www.timmetz.nl';
const personId = `${SITE}/#person`;
const abs = (path: string) => new URL(path, SITE).href;

export const profiles = [
  'https://www.linkedin.com/in/metztim',
  'https://github.com/metztim',
  'https://x.com/timmetz',
  'https://timmetz.medium.com',
  'https://www.weeatrobots.com',
];

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: 'Tim Metz',
  url: `${SITE}/`,
  jobTitle: jobs.at(-1)!.title,
  worksFor: { '@type': 'Organization', name: 'Animalz', url: 'https://www.animalz.co' },
  sameAs: profiles,
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Tim Metz',
  url: `${SITE}/`,
  inLanguage: 'en',
  publisher: { '@id': personId },
};

export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
});

export const article = (post: Post, image: string) => ({
  '@type': 'Article',
  headline: post.data.title,
  description: summaryOf(post),
  datePublished: isoDay(post.data.pubDate),
  ...(post.data.updatedDate && { dateModified: isoDay(post.data.updatedDate) }),
  image: abs(image),
  inLanguage: post.data.lang ?? 'en',
  mainEntityOfPage: abs(`/writing/${post.id}/`),
  author: { '@id': personId },
  publisher: { '@id': personId },
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
