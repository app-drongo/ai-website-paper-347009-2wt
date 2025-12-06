'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  heading: 'Transparent pricing',
  subheading: 'Infrastructure that scales with your workflow. No hidden fees.',
  billingToggleMonthly: 'Monthly',
  billingToggleYearly: 'Yearly',
  plans: [
    {
      name: 'Starter',
      description: 'For individuals',
      priceMonthly: '$0',
      priceYearly: '$0',
      period: '/month',
      ctaText: 'Get started',
      ctaHref: '/signup/starter',
      features: ['3 social accounts', 'Basic scheduling', 'Analytics overview'],
    },
    {
      name: 'Growth',
      description: 'For growing teams',
      priceMonthly: '$29',
      priceYearly: '$24',
      period: '/month',
      ctaText: 'Start free trial',
      ctaHref: '/signup/growth',
      features: ['12 social accounts', 'Smart queues', 'Team collaboration'],
      highlighted: true,
    },
    {
      name: 'Agency',
      description: 'For organizations',
      priceMonthly: '$99',
      priceYearly: '$79',
      period: '/month',
      ctaText: 'Talk to sales',
      ctaHref: '/contact',
      features: ['Unlimited accounts', 'Custom workflows', 'Dedicated support'],
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-background text-foreground py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-4">
            <span data-editable="heading">{config.heading}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            <span data-editable="subheading">{config.subheading}</span>
          </p>

          <div className="mt-8 inline-flex items-center rounded-md border border-border p-1 bg-muted/50">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 text-sm font-medium rounded transition-all duration-200 ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-pressed={!isYearly}
            >
              <span data-editable="billingToggleMonthly">{config.billingToggleMonthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 text-sm font-medium rounded transition-all duration-200 ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              aria-pressed={isYearly}
            >
              <span data-editable="billingToggleYearly">{config.billingToggleYearly}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative transition-all duration-300 ${
                plan.highlighted
                  ? 'border-foreground/20 shadow-lg scale-[1.02] bg-card'
                  : 'border-border bg-card hover:border-border/80'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-foreground/5 to-transparent pointer-events-none" />
              )}
              <CardHeader className="pb-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    <span
                      data-editable={`plans[${idx}].${isYearly ? 'priceYearly' : 'priceMonthly'}`}
                    >
                      {isYearly ? plan.priceYearly : plan.priceMonthly}
                    </span>
                  </span>
                  <span className="text-sm text-muted-foreground">
                    <span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Button
                  onClick={() => navigate(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full mb-6 transition-all duration-200 ${
                    plan.highlighted
                      ? 'bg-foreground text-background hover:bg-foreground/90'
                      : 'bg-transparent border border-border text-foreground hover:bg-accent'
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
                <ul className="space-y-3" role="list">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check
                        className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0"
                        strokeWidth={1.5}
                      />
                      <span className="text-sm text-muted-foreground">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
