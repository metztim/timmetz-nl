import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { monthDay, year } from '../../lib/dates';
import { ogImage } from '../../lib/og';
import { allWriting, isHosted } from '../../lib/writing';

export async function getStaticPaths() {
  const projects = await getCollection('projects');
  return [
    { params: { name: 'site' }, props: { title: 'I build AI systems at Animalz, make Lifeline, and write We Eat Robots.' } },
    ...allWriting.filter(isHosted).map(({ id, data }) => ({
      params: { name: `writing/${id}` },
      props: { title: data.title, detail: `${year(data.pubDate)}.${monthDay(data.pubDate)}`, date: data.pubDate, serif: true },
    })),
    ...projects.map(({ id, data }) => ({
      params: { name: `projects/${id}` },
      props: { title: data.title, detail: String(year(data.startDate)), date: data.startDate },
    })),
  ];
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await ogImage(props as Parameters<typeof ogImage>[0]), { headers: { 'Content-Type': 'image/png' } });
