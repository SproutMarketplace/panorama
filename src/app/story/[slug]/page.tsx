import { stories } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import PointCounterpointView from '@/components/news/PointCounterpointView';
import BiasMeter from '@/components/news/BiasMeter';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ExternalLink, Rss } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug,
  }));
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  const story = stories.find(s => s.slug === params.slug);
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');


  if (!story) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">{story.topic}</h1>
        <p className="text-lg text-muted-foreground">
          Explore the full spectrum of perspectives on this story.
        </p>
      </header>
      
      <PointCounterpointView story={story} />

      <Separator />

      <section className="space-y-6">
        <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
          <Rss className="text-primary"/>
          Original Sources
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {story.articles.map(article => (
            <Card key={article.id}>
              <CardHeader>
                <CardTitle className="text-lg font-headline">{article.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{article.sourceName}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{article.contentSnippet}</p>
                 <BiasMeter score={article.bias} />
              </CardContent>
              <CardContent>
                <Link href={article.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" className="w-full">
                    Read Full Article <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="space-y-6">
        <h2 className="text-2xl font-headline font-bold">Discussion</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
             <Avatar>
              {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User avatar" />}
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="w-full">
              <Textarea placeholder="Join the discussion... What are your thoughts?" />
              <Button className="mt-2">Post Comment</Button>
            </div>
          </div>
          <p className="text-sm text-center text-muted-foreground">Comments section coming soon.</p>
        </div>
      </section>
    </div>
  );
}
