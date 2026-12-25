// A map of the site for AI agents: https://llmstxt.org
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { series } from '../data/series';
import { SITE } from '../lib/schema';
import { topics } from '../lib/topics';
import { hrefOf, isHosted, selectedWriting, summaryOf, type Post } from '../lib/writing';

const abs = (path: string) => new URL(path, SITE).href;
const postLine = (post: Post, note = summaryOf(post)) =>
  `- [${post.data.title}](${isHosted(post) ? abs(`/writing/${post.id}.md`) : hrefOf(post)}): ${note}`;

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.sortOrder - b.data.sortOrder);
  const lines = [
    '# Tim Metz',
    '',
    '> Personal site of Tim Metz: writing since 2006, projects, talks and press, and work history. Every article hosted here is also available as Markdown at /writing/<slug>.md.',
    '',
    '## Pages',
    `- [About](${abs('/about/')}): biography and work history`,
    `- [Timeline](${abs('/timeline/')}): everything on this site by date`,
    `- [Writing](${abs('/writing/')}): the full archive`,
    `- [Media](${abs('/media/')}): interviews, talks, podcasts, and press`,
    '',
    '## Selected writing',
    ...selectedWriting.map(({ post, line }) => postLine(post, line)),
    '',
    '## Topics',
    ...Object.entries(topics).map(([id, { label, description }]) => `- [${label}](${abs(`/writing/topics/${id}/`)}): ${description}`),
    '',
    '## Series',
    ...series.map(({ slug, title, description }) => `- [${title}](${abs(`/writing/series/${slug}/`)}): ${description}`),
    '',
    '## Projects',
    ...projects.map(({ id, data }) => `- [${data.title}](${abs(`/projects/${id}/`)}): ${data.description}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
