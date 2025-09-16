import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Story } from '@/lib/types';
import ArticleListItem from './ArticleListItem';
import { Globe, LandPlot, FlaskConical, Zap, Clock } from 'lucide-react';

interface NewsTabsProps {
  stories: Story[];
}

const newsCategories = [
    { name: 'Latest', icon: Clock, stories: (stories: Story[]) => stories },
    { name: 'Economics', icon: null, stories: (stories: Story[]) => stories.filter(s => s.topic.includes('Debate'))},
    { name: 'Politics', icon: LandPlot, stories: (stories: Story[]) => stories.filter(s => s.topic.includes('Dam')) },
    { name: 'Tech', icon: Zap, stories: (stories: Story[]) => [] },
    { name: 'Climate', icon: FlaskConical, stories: (stories: Story[]) => [] },
    { name: 'Global', icon: Globe, stories: (stories: Story[]) => stories },
];

export default function NewsTabs({ stories }: NewsTabsProps) {
  return (
    <Tabs defaultValue="Latest" className="w-full">
      <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-6">
        {newsCategories.map(category => (
            <TabsTrigger key={category.name} value={category.name}>
                {category.icon && <category.icon className="mr-2"/>}
                {category.name}
            </TabsTrigger>
        ))}
      </TabsList>

        {newsCategories.map(category => (
            <TabsContent key={category.name} value={category.name}>
                <div className="space-y-8">
                {category.stories(stories).length > 0 ? (
                    category.stories(stories).map((story, index) => (
                        <ArticleListItem key={story.id} story={story} isBreaking={category.name === 'Latest' && index === 0} />
                    ))
                ) : (
                    <p className="text-center text-muted-foreground py-8">No articles found in this category.</p>
                )}
                </div>
            </TabsContent>
        ))}
    </Tabs>
  );
}
