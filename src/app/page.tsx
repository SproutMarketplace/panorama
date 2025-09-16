import { stories } from '@/lib/mock-data';
import FeaturedAnalysis from '@/components/news/FeaturedAnalysis';
import NewsTabs from '@/components/news/NewsTabs';
import Hero from '@/components/home/Hero';
import FeatureHighlights from '@/components/home/FeatureHighlights';


export default function Home() {
  const featuredStory = stories[0];
  const otherStories = stories.slice(1);

  return (
    <>
      <Hero />
      <FeatureHighlights />
      <div className="space-y-12 mt-12">
        <FeaturedAnalysis story={featuredStory} />
        <NewsTabs stories={otherStories} />
      </div>
    </>
  );
}
