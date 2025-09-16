import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AreaChart } from 'lucide-react';

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  description: string;
  footerContent: React.ReactNode;
}

export function AuthCard({
  children,
  title,
  description,
  footerContent,
}: AuthCardProps) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <AreaChart className="h-7 w-7 text-primary" />
            <span className="font-bold text-2xl">Panorama</span>
          </Link>
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter>
        <p className="text-sm text-center w-full text-muted-foreground">
          {footerContent}
        </p>
      </CardFooter>
    </Card>
  );
}
