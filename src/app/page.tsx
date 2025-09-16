import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, LineChart, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
          News Without the{' '}
          <span className="text-blue-500">B</span>
          <span className="text-green-500">i</span>
          <span className="text-yellow-500">a</span>
          <span className="text-red-500">s</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Get the facts from all perspectives. Our AI analyzes news from left, right, and center sources to deliver balanced, trustworthy reporting.
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg">Explore News</Button>
          <Button size="lg" variant="outline">How It Works</Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 text-center">
        <Card className="bg-muted/30 border-none">
          <CardHeader className="items-center">
            <div className="p-4 bg-primary/10 rounded-lg">
                <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-semibold text-lg mb-2">AI-Verified Facts</CardTitle>
            <p className="text-muted-foreground text-sm">Our AI cross-references multiple sources to identify verified facts and consensus views.</p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30 border-none">
          <CardHeader className="items-center">
             <div className="p-4 bg-primary/10 rounded-lg">
                <LineChart className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-semibold text-lg mb-2">Bias Transparency</CardTitle>
            <p className="text-muted-foreground text-sm">See the political lean of every source with our bias meter and balanced analysis.</p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30 border-none">
          <CardHeader className="items-center">
             <div className="p-4 bg-primary/10 rounded-lg">
                <Users className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-semibold text-lg mb-2">Civil Discussion</CardTitle>
            <p className="text-muted-foreground text-sm">Join fact-based conversations with trust scores that promote respectful dialogue.</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
