import Link from 'next/link';
import Image from 'next/image';
import type { Story } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageSquare, Heart, ExternalLink } from 'lucide-react';

interface ArticleListItemProps {
  story: Story;
  isBreaking?: boolean;
}

export default function ArticleListItem({ story, isBreaking = false }: ArticleListItemProps) {
  return (
    <div className="grid md:grid-cols-5 gap-6 items-center">
      <div className="md:col-span-2">
        <Link href={`/story/${story.slug}`}>
          <Image
            src={story.image.url}
            alt={story.topic}
            width={600}
            height={400}
            className="rounded-lg object-cover aspect-video transition-transform hover:scale-105"
            data-ai-hint={story.image.hint}
          />
        </Link>
      </div>
      <div className="md:col-span-3 space-y-3">
        {isBreaking && (
          <Badge variant="destructive" className="animate-pulse">
            Breaking
          </Badge>
        )}
        <h3 className="text-xl font-headline">
          <Link href={`/story/${story.slug}`}>{story.topic}</Link>
        </h3>
        <p className="text-muted-foreground text-sm">{story.centristSummary}</p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Heart className="size-4" />
              <span>{Math.floor(Math.random() * 1000)}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="size-4" />
              <span>{Math.floor(Math.random() * 300)}</span>
            </div>
          </div>
          <span className="text-xs">{new Date(story.timestamp).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {story.articles.slice(0, 3).map((article) => (
             <Button key={article.id} variant="secondary" size="sm" asChild>
                <Link href={article.url} target="_blank">{article.sourceName} <ExternalLink className="ml-2 size-3"/></Link>
             </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
