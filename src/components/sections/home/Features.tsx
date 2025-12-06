'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Zap } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  label: 'Capabilities',
  title: 'Engineered for output.',
  subtitle: 'Infrastructure-grade tools for teams who ship content at scale.',
  ctaText: 'Explore all features',
  ctaHref: '/features',
  features: [
    {
      icon: 'calendar',
      title: 'Omnichannel Composer',
      description:
        'Write once, publish everywhere. Paper automatically formats your media and text to fit the native constraints of every platform.',
    },
    {
      icon: 'users',
      title: 'Approval Workflows',
      description:
        'Frictionless collaboration. Built-in review cycles that keep your team aligned without the back-and-forth.',
    },
    {
      icon: 'zap',
      title: 'Algorithmic Timing',
      description:
        'We post when the world is watching. Smart queues analyze audience patterns to maximize reach.',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  calendar: Calendar,
  users: Users,
  zap: Zap,
} as const;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  return (
    <section id="features" className="bg-muted/30 text-foreground py-24 sm:py-32 lg:py-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <span
            className="inline-block text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4"
            data-editable="label"
          >
            {config.label}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Calendar;

            return (
              <Card
                key={idx}
                className="group bg-card border border-border/50 hover:border-border transition-all duration-300 rounded-xl overflow-hidden"
              >
                <CardContent className="p-6 sm:p-8">
                  {/* Icon Container */}
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                    <IconComponent
                      className="w-5 h-5 text-foreground/70 group-hover:text-primary transition-colors duration-300"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-medium text-foreground mb-3 tracking-tight">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="border-border/50 hover:border-border hover:bg-secondary/50 text-foreground rounded-md px-6 py-3 text-sm font-medium transition-all duration-300"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
