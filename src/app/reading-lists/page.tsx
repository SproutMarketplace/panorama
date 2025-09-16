import { readingLists, allArticles } from '@/lib/mock-data';
import ReadingListCard from '@/components/user/ReadingListCard';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ReadingListsPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-headline font-bold tracking-tight">Shared Reading Lists</h1>
            <p className="text-lg text-muted-foreground">
            Curated perspectives from the community.
            </p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Create List
        </Button>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {readingLists.map((list) => {
          const articlesInList = allArticles.filter(article => list.articleIds.includes(article.id));
          return <ReadingListCard key={list.id} readingList={list} articles={articlesInList} />;
        })}
      </div>
    </div>
  );
}
