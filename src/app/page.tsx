import { stories } from '@/lib/mock-data';
import FeaturedAnalysis from '@/components/news/FeaturedAnalysis';
import NewsTabs from '@/components/news/NewsTabs';


export default function Home() {
  const featuredStory = stories[0];
  const otherStories = stories.slice(1);

  return (
    <div className="space-y-12">
      <FeaturedAnalysis story={featuredStory} />
      <NewsTabs stories={otherStories} />
    </div>
  );
}
