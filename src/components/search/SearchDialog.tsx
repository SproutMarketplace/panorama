'use client';

import * as React from 'react';
import { File, ListFilter, Newspaper } from 'lucide-react';

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { stories } from '@/lib/mock-data';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: Props) {

  const handleSelect = (url: string) => {
    window.open(url, '_blank');
    onOpenChange(false);
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search for news, topics, or sources..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Stories">
          {stories.map((story) => (
            <CommandItem key={story.id} onSelect={() => handleSelect(`/story/${story.slug}`)}>
              <Newspaper className="mr-2 h-4 w-4" />
              <span>{story.topic}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Articles">
          {stories.flatMap(story => story.articles).map((article) => (
            <CommandItem key={article.id} onSelect={() => handleSelect(article.url)}>
              <File className="mr-2 h-4 w-4" />
              <span>{article.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Sources">
        {[...new Set(stories.flatMap(story => story.articles).map(a => a.sourceName))].map((sourceName) => (
            <CommandItem key={sourceName} onSelect={() => onOpenChange(false)}>
                <ListFilter className="mr-2 h-4 w-4" />
                <span>{sourceName}</span>
            </CommandItem>
        ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
