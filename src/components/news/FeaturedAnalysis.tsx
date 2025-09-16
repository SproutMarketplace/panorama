import Image from 'next/image';
import { Story } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AreaChart, CheckCircle, ExternalLink, Heart, MessageSquare } from 'lucide-react';
import BiasMeter from './BiasMeter';
import Link from 'next/link';

interface FeaturedAnalysisProps {
  story: Story;
}

export default function FeaturedAnalysis({ story }: FeaturedAnalysisProps) {
  return (
    <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <AreaChart className="text-primary"/>
                Featured Analysis
            </h2>
            <Badge variant="outline" className="border-green-500 text-green-500">
                <CheckCircle className="mr-2 h-4 w-4"/>
                AI Verified
            </Badge>
        </div>
      <div className="bg-card border rounded-lg overflow-hidden">
        <div className="aspect-video relative">
          <Image src="https://picsum.photos/seed/markets/1200/600" alt="Featured article background" fill className="object-cover" data-ai-hint="stock market chart"/>
        </div>
        <div className="p-6 space-y-4">
            <div>
                <Badge variant="secondary">Economics</Badge>
            </div>
            <h3 className="text-3xl font-headline">
                <Link href={`/story/${story.slug}`}>{story.topic}</Link>
            </h3>
            <div className="flex justify-end">
                <BiasMeter score={0} className="w-48"/>
            </div>
            <p className="text-muted-foreground">
                AI Analysis: {story.centristSummary}
            </p>
            <div className="flex flex-wrap gap-2">
                {story.articles.slice(0, 3).map(article => (
                    <Badge key={article.id} variant="outline">{article.sourceName}</Badge>
                ))}
            </div>
            <hr/>
            <div className="flex justify-between items-center text-muted-foreground">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                        <Heart className="size-5" />
                        <span>567</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <MessageSquare className="size-5" />
                        <span>234</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm">{new Date(story.timestamp).toLocaleDateString()}</span>
                     <Button variant="ghost" size="icon" asChild>
                        <Link href={`/story/${story.slug}`}>
                            <ExternalLink className="size-5" />
                        </Link>
                     </Button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
