export interface Article {
  id: string;
  title: string;
  sourceName: string;
  url: string;
  bias: number; // -5 (far left) to +5 (far right)
  contentSnippet: string;
}

export interface Story {
  id: string;
  slug: string;
  topic: string;
  centristSummary: string;
  leftSummary: string;
  rightSummary: string;
  articles: Article[];
  timestamp: string;
  image: {
    url: string;
    hint: string;
  }
}

export interface ReadingList {
  id: string;
  name: string;
  description: string;
  articleIds: string[];
  author: string;
}
