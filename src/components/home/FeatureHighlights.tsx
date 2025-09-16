import { Newspaper, Scale, Users } from "lucide-react";

const features = [
  {
    name: 'Comprehensive Coverage',
    description: 'We bring you news from a wide range of sources, ensuring you get the full picture.',
    icon: Newspaper,
  },
  {
    name: 'Unbiased Summaries',
    description: 'Our AI provides a neutral, fact-based summary for every story, cutting through the noise.',
    icon: Scale,
  },
  {
    name: 'Community Insights',
    description: 'Engage with a diverse community and see what others are saying about the news.',
    icon: Users,
  },
]

export default function FeatureHighlights() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Your Unbiased News Source</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to stay informed
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Panorama provides you with the tools to understand the news from all angles. We filter out the bias so you can form your own opinions.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-foreground">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
