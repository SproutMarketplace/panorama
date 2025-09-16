import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative h-[500px] w-full rounded-lg overflow-hidden">
      <Image
        src="https://picsum.photos/seed/panorama/1200/800"
        alt="A collage of different news sources and headlines"
        fill
        className="object-cover"
        priority
        data-ai-hint="news collage"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          See the whole picture.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
          Tired of biased news? Panorama offers a balanced perspective by summarizing articles from across the political spectrum, so you can form your own informed opinion.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button>Get Started</Button>
          <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">Learn More &rarr;</Button>
        </div>
      </div>
    </div>
  );
}
