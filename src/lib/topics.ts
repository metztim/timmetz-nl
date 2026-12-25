export const topics = {
  ai: { label: 'AI', description: 'Working with AI, and what it does to work and thinking.' },
  focus: { label: 'Focus and habits', description: 'Productivity methods, routines, and paying attention.' },
  startup: { label: 'Building a startup', description: 'Saent from the inside: hardware, crowdfunding, money, and mistakes.' },
  content: { label: 'Content and craft', description: 'Content marketing, writing, and presentations.' },
  books: { label: 'Books', description: 'Reviews, summaries, and reading lists.' },
  life: { label: 'Life', description: 'Personal essays, China, and years in review.' },
  teams: { label: 'Teams and meetings', description: 'Agile, management, and goals.' },
  'digital-inclusion': { label: 'Digital inclusion', description: 'KaiOS and getting the next billion people online.' },
  travel: { label: 'Africa and travel', description: 'The Inside Africa diary from 2006, and other journeys.' },
  technology: { label: 'Technology and design', description: 'Products, interfaces, and the companies behind them.' },
  lifeline: { label: 'Lifeline and Saent news', description: 'Release notes and product updates.' },
} as const;

export type Topic = keyof typeof topics;
export const topicIds = Object.keys(topics) as [Topic, ...Topic[]];

export const kindIds = [
  'essay', 'how-to', 'book-review', 'release-notes', 'announcement',
  'interview', 'newsletter', 'travel-diary', 'roundup',
] as const;
