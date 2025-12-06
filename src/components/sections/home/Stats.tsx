'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Users, Calendar, Globe } from 'lucide-react';

const DEFAULT_STATS = {
  label: 'Trusted by teams worldwide',
  stats: [
    {
      value: '12M+',
      label: 'Posts Scheduled',
      description: 'Across all platforms',
    },
    {
      value: '50K+',
      label: 'Active Teams',
      description: 'Using Paper daily',
    },
    {
      value: '12',
      label: 'Platforms',
      description: 'Fully integrated',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  const icons = [Calendar, Users, Globe];

  return (
    <section id="stats" className="bg-background text-foreground py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <div className="text-center mb-12 sm:mb-16">
          <span
            data-editable="label"
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
          >
            {config.label}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 lg:gap-12">
          {config.stats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border border-border/50 hover:border-border transition-colors duration-300"
              >
                <CardContent className="p-8 sm:p-10 text-center">
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                      <Icon
                        className="h-5 w-5 text-muted-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Value */}
                  <p className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-2">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </p>

                  {/* Label */}
                  <p className="text-sm font-medium uppercase tracking-wide text-foreground mb-1">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Subtle Divider */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <div className="h-px w-24 bg-border" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
