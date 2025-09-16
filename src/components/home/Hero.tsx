import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8 text-center bg-background/50">
      <Image
        src="/landing.jpeg"
        alt="Background image of various news sources"
        fill
        className="object-cover -z-20"
      />
       <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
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
