'use client'

import { CheckCircle2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Link from 'next/link';

interface FactCheckProps {
  children: React.ReactNode;
  factCheckUrl: string;
}

export default function FactCheck({ children, factCheckUrl }: FactCheckProps) {
  return (
    <TooltipProvider>
      <Tooltip delayDuration={100}>
        <TooltipTrigger asChild>
          <span className="inline-flex items-baseline gap-1 bg-primary/10 p-0.5 rounded-sm border-b-2 border-dashed border-primary/50 cursor-pointer transition-colors hover:bg-primary/20">
            {children}
            <CheckCircle2 className="size-3 text-primary/80 shrink-0 self-center" />
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <Link href={factCheckUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm">
            View Fact-Check
          </Link>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
