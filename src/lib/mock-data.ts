import { Story, ReadingList, Article } from './types';

export const allArticles: Article[] = [
  { id: 'article-1', title: 'Squirrels Demand More Nuts, Citing Economic Hardship', sourceName: 'The Daily Chirp (Left)', url: '#', bias: -4, contentSnippet: 'Activists argue that the current nut distribution is unfair and benefits only the top 1% of forest creatures.' },
  { id: 'article-2', title: 'Nut Shortage? Squirrels Point Paws at Hoarding Chipmunks', sourceName: 'The Center Branch', url: '#', bias: 0, contentSnippet: 'An investigation reveals that local chipmunk communities have amassed a significant stockpile of nuts, leading to scarcity for others.' },
  { id: 'article-3', title: 'Free Market Nuts: Squirrels Should Work Harder, Says Bear Economist', sourceName: 'The Right Wing Post', url: '#', bias: 4, contentSnippet: 'Prominent economist argues that market forces should determine nut allocation and that squirrels should adapt rather than seek handouts.' },
  { id: 'article-4', title: 'The Acorn Accord: A Path to Peace?', sourceName: 'The Progressive Pigeon', url: '#', bias: -3, contentSnippet: 'A new proposal, the Acorn Accord, suggests a community-based nut bank to ensure equitable access for all.' },
  { id: 'article-5', title: 'Chipmunk CEO Defends Nut Stockpile: "It\'s Smart Planning"', sourceName: 'Wall Street Journal (Animal Edition)', url: '#', bias: 3, contentSnippet: 'The CEO of Chipmunk Holdings defends their large nut reserves as a prudent strategy against winter uncertainty.' },

  { id: 'article-6', title: 'New Dam Project Sparks Environmental Concerns', sourceName: 'The Green Gazette', url: '#', bias: -5, contentSnippet: 'Beavers\' latest construction project threatens to flood a major wildflower meadow, sparking outrage from butterfly conservationists.' },
  { id: 'article-7', title: 'Dam Good for Business: Beavers Tout Economic Benefits', sourceName: 'The Economic Eagle', url: '#', bias: 5, contentSnippet: 'The Beaver Builders Union highlights the job creation and water security benefits of the new dam, calling it a win for the local economy.' },
  { id: 'article-8', title: 'Dam Debate Divides Forest Community', sourceName: 'The Forest Chronicle', url: '#', bias: -1, contentSnippet: 'The proposed dam has created a complex debate, with valid points on both environmental impact and economic growth.' },
];

export const stories: Story[] = [
  {
    id: 'story-1',
    slug: 'the-great-squirrel-debate-2024',
    topic: 'The Great Squirrel Debate of 2024',
    centristSummary: 'A significant nut shortage in the local forest has led to widespread debate. Reports indicate that while squirrels are experiencing hardship, local chipmunk populations have accumulated large stockpiles. Economic and social solutions are being proposed, ranging from community nut banks to free-market approaches.',
    leftSummary: 'The current nut crisis is a clear example of systemic inequality. The hoarding of resources by a wealthy few (the chipmunks) while the working class (the squirrels) suffers is unacceptable. The Acorn Accord offers a just, community-focused solution to ensure no one goes hungry.',
    rightSummary: 'This "shortage" is a result of poor planning by the squirrel community. Instead of seeking handouts through socialist schemes like the "Acorn Accord," they should embrace the principles of hard work and individual responsibility. The chipmunks\' success should be celebrated as a model of smart financial planning.',
    articles: [allArticles[0], allArticles[1], allArticles[2], allArticles[3], allArticles[4]],
    timestamp: '2024-07-30T10:00:00Z',
    image: {
      url: 'https://picsum.photos/seed/squirrel/600/400',
      hint: 'squirrel nature'
    }
  },
  {
    id: 'story-2',
    slug: 'beaver-dam-controversy',
    topic: 'The Beaver Dam Controversy',
    centristSummary: 'A new dam constructed by the Beaver Builders Union has become a point of contention. Environmental groups raise concerns about the flooding of a wildflower meadow, a critical habitat for butterflies. Meanwhile, proponents of the dam point to significant economic benefits, including job creation and improved water management for the region.',
    leftSummary: 'The beavers\' reckless industrial project is an ecological disaster in the making. The destruction of the wildflower meadow for profit is a shortsighted move that ignores the long-term value of biodiversity. We must prioritize the protection of our fragile ecosystems over corporate greed.',
    rightSummary: 'The Beaver Dam is a triumph of industry and a vital piece of infrastructure. The economic prosperity and water security it brings far outweigh the sentimental concerns for a patch of flowers. This project is a testament to the progress that can be achieved when we empower our builders and innovators.',
    articles: [allArticles[5], allArticles[6], allArticles[7]],
    timestamp: '2024-07-29T18:30:00Z',
    image: {
      url: 'https://picsum.photos/seed/beaver/600/400',
      hint: 'beaver dam'
    }
  },
];

export const readingLists: ReadingList[] = [
    {
        id: 'list-1',
        name: 'Understanding the Nut Economy',
        description: 'A collection of articles to get a balanced view on the recent nut shortage.',
        articleIds: ['article-1', 'article-2', 'article-3'],
        author: 'Jane Doe',
    },
    {
        id: 'list-2',
        name: 'Infrastructure vs. Environment',
        description: 'Key readings on the Beaver Dam debate.',
        articleIds: ['article-6', 'article-7', 'article-8'],
        author: 'John Smith',
    }
];
