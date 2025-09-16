import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gray-900 py-24 sm:py-32 text-center rounded-lg">
      <Image
        src="/landing.jpeg"
        alt="Background image of various news sources"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        fill
        priority
      />
      <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply" />
      <div
        className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
        aria-hidden="true"
      >
        <div
          className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      <div
        className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
        aria-hidden="true"
      >
        <div
          className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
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