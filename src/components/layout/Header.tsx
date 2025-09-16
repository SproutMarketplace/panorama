'use client';

import Link from 'next/link';
import { AreaChart, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';
import { SearchDialog } from '../search/SearchDialog';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const navItems = [
    { href: '/', label: 'Headlines' },
    { href: '/analysis', label: 'Analysis' },
    { href: '/topics', label: 'Topics' },
  ];

  return (
    <>
      <SearchDialog open={open} onOpenChange={setOpen} />
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-8 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <AreaChart className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Panorama</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'transition-colors hover:text-foreground/80',
                  pathname === item.href ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-1 items-center justify-end gap-4">
            <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Button variant="outline">Trust Score: 85</Button>
            <Button asChild>
              <Link href="/auth/sign-in">
                <User className="mr-2" />
                Sign In
              </Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}