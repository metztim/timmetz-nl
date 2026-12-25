// Every hosted article is also served as plain Markdown, for AI agents and anyone who prefers it.
import type { APIRoute } from 'astro';
import { isoDay } from '../../lib/dates';
import { resolveLink } from '../../lib/own-links.mjs';
import { allWriting, isHosted, saentNote, summaryOf, type Post } from '../../lib/writing';

export const getStaticPaths = () =>
  allWriting.filter(isHosted).map(post => ({ params: { slug: post.id }, props: { post } }));

export const GET: APIRoute<{ post: Post }> = ({ props: { post }, site }) => {
  const absolute = (href: string) => (href.startsWith('/') ? new URL(href, site).href : href);
  const body = (post.body ?? '').replace(/(\]\()([^)\s]+)/g, (_, open, href) => open + absolute(resolveLink(href)));
  return new Response([
    `# ${post.data.title}`,
    `By Tim Metz, ${isoDay(post.data.pubDate)}. Source: ${absolute(`/writing/${post.id}/`)}`,
    post.data.saentEnded && `*${saentNote} [Lifeline](${absolute('/projects/lifeline/')}).*`,
    summaryOf(post) && `> ${summaryOf(post)}`,
    body.trim(),
  ].filter(Boolean).join('\n\n') + '\n');
};
