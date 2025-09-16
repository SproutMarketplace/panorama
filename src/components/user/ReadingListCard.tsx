import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Article, ReadingList } from '@/lib/types';
import { User, Share2 } from 'lucide-react';
import { Button } from '../ui/button';

interface ReadingListCardProps {
  readingList: ReadingList;
  articles: Article[];
}

export default function ReadingListCard({ readingList, articles }: ReadingListCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="font-headline">{readingList.name}</CardTitle>
        <CardDescription>{readingList.description}</CardDescription>
        <div className="flex items-center pt-2">
            <User className="mr-2 h-4 w-4 text-muted-foreground"/>
            <p className="text-xs text-muted-foreground">Curated by {readingList.author}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <h4 className="text-sm font-semibold">Included Articles:</h4>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          {articles.map(article => (
            <li key={article.id} className="truncate">{article.title}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
            <Share2 className="mr-2 h-4 w-4" />
            Share List
        </Button>
      </CardFooter>
    </Card>
  );
}
