import { stories } from '@/lib/mock-data';
import StoryCard from '@/components/news/StoryCard';

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold tracking-tight">Today's Consensus</h1>
        <p className="text-lg text-muted-foreground">
          Synthesized, centrist summaries of the world's most important stories.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
}
