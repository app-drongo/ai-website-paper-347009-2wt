'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_INTEGRATIONS = {
  label: 'Integrations',
  title: 'The Universal API for Content.',
  description:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  ctaText: 'View all integrations',
  ctaHref: '/integrations',
  platforms: [
    { name: 'X', icon: '𝕏' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'Instagram', icon: '◎' },
    { name: 'TikTok', icon: '♪' },
    { name: 'YouTube', icon: '▶' },
    { name: 'Threads', icon: '@' },
    { name: 'Pinterest', icon: 'P' },
    { name: 'Facebook', icon: 'f' },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="relative bg-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left: Copy */}
          <div className="max-w-xl">
            <span
              className="inline-block text-xs font-medium uppercase tracking-[0.05em] text-muted-foreground mb-4"
              data-editable="label"
            >
              {config.label}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
              <span data-editable="description">{config.description}</span>
            </p>
            <Button
              variant="outline"
              className="rounded-md border-border hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={() => navigate(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Right: Integration Mesh */}
          <div className="relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
            {/* Center Paper logo */}
            <div
              className={`
                absolute z-10 w-16 h-16 sm:w-20 sm:h-20 
                bg-foreground text-background 
                rounded-xl flex items-center justify-center
                font-semibold text-2xl sm:text-3xl
                shadow-lg
                transition-all duration-700 ease-out
                ${isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}
              `}
            >
              P
            </div>

            {/* Pulsing ring */}
            <div
              className={`
                absolute w-24 h-24 sm:w-28 sm:h-28 
                border border-border rounded-full
                transition-all duration-1000 ease-out
                ${isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}
              `}
            />
            <div
              className={`
                absolute w-40 h-40 sm:w-48 sm:h-48 
                border border-border/50 rounded-full
                transition-all duration-1000 delay-100 ease-out
                ${isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}
              `}
            />

            {/* Platform nodes */}
            {config.platforms.map((platform, idx) => {
              const angle = (idx / config.platforms.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 140;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div
                  key={platform.name}
                  className={`
                    absolute w-12 h-12 sm:w-14 sm:h-14
                    bg-card border border-border rounded-lg
                    flex items-center justify-center
                    text-sm sm:text-base font-medium text-foreground
                    shadow-sm hover:shadow-md hover:border-foreground/20
                    transition-all duration-500 ease-out
                    ${isVisible ? 'opacity-100' : 'opacity-0'}
                  `}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    transitionDelay: `${150 + idx * 75}ms`,
                  }}
                  title={platform.name}
                >
                  <span data-editable={`platforms[${idx}].icon`}>{platform.icon}</span>
                </div>
              );
            })}

            {/* Connection lines (SVG) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="-200 -200 400 400"
            >
              {config.platforms.map((platform, idx) => {
                const angle = (idx / config.platforms.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 140;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <line
                    key={`line-${platform.name}`}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    className={`
                      stroke-border
                      transition-all duration-700 ease-out
                      ${isVisible ? 'opacity-100' : 'opacity-0'}
                    `}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    style={{ transitionDelay: `${100 + idx * 50}ms` }}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
