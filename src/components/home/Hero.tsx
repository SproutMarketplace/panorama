import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <div 
      className="relative overflow-hidden py-24 sm:py-32 text-center rounded-lg"
    >
      <Image
        src="/landing.jpeg"
        alt="A collage of different news sources and headlines"
        fill
        className="object-cover"
        priority
        data-ai-hint="news collage"
      />
      <div className="absolute inset-0 bg-gray-900/60" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                See the whole picture.
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
                Tired of biased news? Panorama offers a balanced perspective by summarizing articles from across the political spectrum, so you can form your own informed opinion.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button>Get Started</Button>
                <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">Learn More &rarr;</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
