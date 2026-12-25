import rss from '@astrojs/rss';
import { allWriting, hrefOf, summaryOf } from '../lib/writing';

export function GET(context) {
  return rss({
    title: 'Tim Metz',
    description: 'Writing by Tim Metz about AI, focus, and building things.',
    site: context.site,
    items: allWriting.filter(post => !post.data.minor).map(post => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: summaryOf(post),
      link: hrefOf(post),
      categories: post.data.topics,
    })),
    customData: '<language>en</language>',
  });
}
