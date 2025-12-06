'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  tagline: 'Ready to ship?',
  headline: 'Reclaim your time.',
  subheadline: 'Automated publishing for the modern web. Start scheduling in under 60 seconds.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  footnote: 'No credit card required. Cancel anytime.',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="cta"
      className="relative bg-foreground text-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tagline */}
          <p className="text-sm font-medium uppercase tracking-[0.05em] text-background/60 mb-4">
            <span data-editable="tagline">{config.tagline}</span>
          </p>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            <span data-editable="headline">{config.headline}</span>
          </h2>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-background/70 leading-relaxed max-w-2xl mx-auto mb-10">
            <span data-editable="subheadline">{config.subheadline}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 rounded-md px-8 py-6 text-base font-medium transition-all duration-300 ease-out group"
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              variant="outline"
              size="lg"
              className="border-background/20 text-background hover:bg-background/10 hover:border-background/40 rounded-md px-8 py-6 text-base font-medium transition-all duration-300 ease-out"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Footnote */}
          <p className="text-sm text-background/50">
            <span data-editable="footnote">{config.footnote}</span>
          </p>
        </div>
      </div>

      {/* Decorative elements - subtle corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-background/10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-background/10" />
    </section>
  );
}
