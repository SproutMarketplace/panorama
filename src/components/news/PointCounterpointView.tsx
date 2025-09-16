import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Story } from "@/lib/types";
import FactCheck from "./FactCheck";

interface PointCounterpointViewProps {
  story: Story;
}

export default function PointCounterpointView({ story }: PointCounterpointViewProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-headline text-center">Left Perspective</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">{story.leftSummary}</p>
        </CardContent>
      </Card>
      <Card className="border-2 border-primary shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-headline text-center text-primary">AI Centrist View</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            {story.centristSummary.split('chipmunk populations have accumulated large stockpiles')[0]}
            <FactCheck factCheckUrl="#">
              chipmunk populations have accumulated large stockpiles
            </FactCheck>
            {story.centristSummary.split('chipmunk populations have accumulated large stockpiles')[1]}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-headline text-center">Right Perspective</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">{story.rightSummary}</p>
        </CardContent>
      </Card>
    </div>
  );
}
