import Link from 'next/link';
import Image from 'next/image';
import type { Story } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import BiasMeter from './BiasMeter';

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <Link href={`/story/${story.slug}`} className="group">
      <Card className="flex flex-col h-full overflow-hidden transition-all group-hover:border-primary/50 group-hover:shadow-lg">
        <CardHeader>
          <div className="aspect-video relative mb-4">
            <Image 
              src={story.image.url} 
              alt={story.topic} 
              fill 
              className="object-cover rounded-md" 
              data-ai-hint={story.image.hint}
            />
          </div>
          <CardTitle className="font-headline text-xl leading-snug">{story.topic}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground line-clamp-3">{story.centristSummary}</p>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <div className="w-full">
            <p className="text-sm font-semibold mb-2">AI-Generated Centrist View</p>
            <BiasMeter score={0} />
          </div>
          <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground">
            See Full Spectrum <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
