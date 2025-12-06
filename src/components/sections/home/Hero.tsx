'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useEffect, useState } from 'react';

const DEFAULT_HERO = {
  headline: 'The social infrastructure for modern teams.',
  subheadline:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  composerPlaceholder: 'Launching V2 today...',
  platforms: ['Twitter', 'LinkedIn', 'Instagram'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    setIsVisible(true);
    const text = config.composerPlaceholder;
    let index = 0;
    const timer = setInterval(() => {
      if (index <= text.length) {
        setTypedText(text.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [config.composerPlaceholder]);

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Subtle dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 lg:pt-48 pb-20">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-medium tracking-tight text-foreground leading-[1.1]">
            <span data-editable="headline">{config.headline}</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subheadline">{config.subheadline}</span>
          </p>

          {/* CTAs */}
          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-md px-6 h-12 text-sm font-medium"
              onClick={() => navigate(config.primaryCtaHref)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border bg-transparent hover:bg-accent rounded-md px-6 h-12 text-sm font-medium"
              onClick={() => navigate(config.secondaryCtaHref)}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>
        </div>

        {/* Floating Composer UI */}
        <div
          className={`mt-16 sm:mt-20 lg:mt-24 max-w-2xl mx-auto transition-all duration-1000 delay-300 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative bg-card border border-border rounded-xl p-6 shadow-sm">
            {/* Composer Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-muted" />
                <div className="w-3 h-3 rounded-full bg-muted" />
                <div className="w-3 h-3 rounded-full bg-muted" />
              </div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                New Post
              </span>
            </div>

            {/* Text Input Area */}
            <div className="bg-background border border-border rounded-lg p-4 mb-4 min-h-[80px]">
              <p className="text-foreground text-sm sm:text-base">
                <span data-editable="composerPlaceholder">
                  {typedText}
                  <span className="inline-block w-0.5 h-4 bg-foreground ml-0.5 animate-pulse" />
                </span>
              </p>
            </div>

            {/* Platform Selection */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {config.platforms.map((platform, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-1.5 bg-accent text-accent-foreground rounded-md text-xs font-medium border border-border"
                  >
                    <span data-editable={`platforms[${idx}]`}>{platform}</span>
                  </div>
                ))}
              </div>
              <Button
                size="sm"
                className="bg-foreground text-background hover:bg-foreground/90 rounded-md text-xs"
              >
                <Play className="mr-1.5 h-3 w-3" />
                Schedule
              </Button>
            </div>

            {/* Decorative paper planes */}
            <div className="absolute -top-4 -right-4 w-8 h-8 opacity-20">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path
                  d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
