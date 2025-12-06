'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_LOGOS = {
  label: 'Trusted by',
  logos: [
    { name: 'Linear', id: 'linear' },
    { name: 'Vercel', id: 'vercel' },
    { name: 'Stripe', id: 'stripe' },
    { name: 'Notion', id: 'notion' },
    { name: 'Figma', id: 'figma' },
    { name: 'Slack', id: 'slack' },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.1,
    });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const LogoIcon = ({ id, className }: { id: string; className?: string }) => {
    const icons: Record<string, JSX.Element> = {
      linear: (
        <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
          <path d="M1.22 61.44a48.85 48.85 0 0 1 37.34-37.34l61.44 61.44a48.85 48.85 0 0 1-37.34 37.34L1.22 61.44Z" />
          <path
            d="M73.27 0a48.85 48.85 0 0 1 26.73 26.73L26.73 100A48.85 48.85 0 0 1 0 73.27L73.27 0Z"
            opacity="0.5"
          />
        </svg>
      ),
      vercel: (
        <svg viewBox="0 0 76 65" fill="currentColor" className={className}>
          <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
        </svg>
      ),
      stripe: (
        <svg viewBox="0 0 60 25" fill="currentColor" className={className}>
          <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V5.57h3.76l.08 1.02a4.7 4.7 0 0 1 3.23-1.29c2.9 0 5.62 2.6 5.62 7.4 0 5.23-2.7 7.6-5.65 7.6zM40 9.17c-.74 0-1.42.27-1.96.72l.04 6.36c.49.37 1.17.65 1.92.65 1.51 0 2.54-1.68 2.54-3.89 0-2.16-1.01-3.84-2.54-3.84zM28.24 5.57h4.13v14.44h-4.13V5.57zm0-5.13L32.37 0v3.36l-4.13.88V.44zm-4.32 9.35v10.22H19.8V5.57h3.7l.1 1.8a4.04 4.04 0 0 1 3.86-1.96v3.63c-.46-.1-.94-.15-1.4-.15-1.4 0-2.14.7-2.14 1.9zM13.12 6.28c-.92-.55-2.2-.98-3.24-.98-1.07 0-1.63.42-1.63 1.01 0 .66.86.93 1.91 1.16l.86.18c2.17.46 3.6 1.58 3.6 3.9 0 2.96-2.39 4.75-6.09 4.75-1.93 0-4.03-.56-5.3-1.44l1.38-2.65c.95.7 2.64 1.26 3.95 1.26 1.18 0 1.81-.42 1.81-1.05 0-.59-.68-.9-1.91-1.16l-.86-.18c-2.37-.5-3.55-1.77-3.55-3.85 0-2.76 2.17-4.68 5.72-4.68 1.7 0 3.68.42 4.73 1.05l-1.38 2.68z" />
        </svg>
      ),
      notion: (
        <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
          <path
            d="M6.017 4.313l55.333-4.087c6.797-.583 8.543-.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277-1.553 6.807-6.99 7.193L24.467 99.967c-4.08.193-6.023-.39-8.16-3.113L3.3 79.94c-2.333-3.113-3.3-5.443-3.3-8.167V11.113c0-3.497 1.553-6.413 6.017-6.8z"
            fillRule="evenodd"
          />
          <path
            d="M61.35.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257-3.89c5.433-.387 6.99-2.917 6.99-7.193V20.64c0-2.21-.873-2.847-3.443-4.733L75.99 3.147C71.903.227 70.147-.167 63.35.227z"
            fill="#fff"
            fillRule="evenodd"
          />
          <path
            d="M27.133 18.893c-5.05.293-6.2.36-9.1-1.94l-5.433-4.28c-.777-.583-.39-1.36 1.553-1.553l52.42-3.887c4.467-.39 6.797 1.167 8.543 2.527l6.607 4.667c.39.193.97 1.167.193 1.167l-54.18 3.107v.193z"
            fillRule="evenodd"
          />
          <path
            d="M21.7 90.137V33.64c0-2.527.777-3.697 3.103-3.893L86.05 26.14c2.14-.193 3.107 1.167 3.107 3.693v55.913c0 2.527-.39 4.667-3.883 4.86l-58.567 3.5c-3.493.193-5.007-1.167-5.007-3.97z"
            fill="#fff"
            fillRule="evenodd"
          />
          <path
            d="M67.233 39.893c.39 1.75 0 3.5-1.75 3.7l-2.723.583v41.36c-2.333 1.167-4.467 1.75-6.217 1.75-2.917 0-3.69-.97-5.823-3.5L34.093 56.057v26.133l5.63 1.36s0 3.5-4.857 3.5l-13.39.777c-.39-.777 0-2.723 1.36-3.11l3.497-.97V47.867l-4.857-.39c-.39-1.75.583-4.277 3.3-4.473l14.357-.97 17.86 27.3V46.5l-4.663-.583c-.39-2.14 1.167-3.693 3.103-3.887l13.8-.137z"
            fillRule="evenodd"
          />
        </svg>
      ),
      figma: (
        <svg viewBox="0 0 38 57" fill="currentColor" className={className}>
          <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
          <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
        </svg>
      ),
      slack: (
        <svg viewBox="0 0 54 54" fill="currentColor" className={className}>
          <path d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386" />
          <path d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387" />
          <path d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386" />
          <path d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.25m14.336-.001v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.249a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387" />
        </svg>
      ),
    };
    return icons[id] || null;
  };

  const logoItems = [...config.logos, ...config.logos];

  return (
    <section
      ref={sectionRef}
      id="logos"
      className="bg-background py-16 sm:py-20 border-y border-border overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-xs uppercase tracking-[0.05em] text-muted-foreground font-medium">
          <span data-editable="label">{config.label}</span>
        </p>
      </div>

      <div
        className={`relative transition-opacity duration-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex animate-marquee">
          {logoItems.map((logo, idx) => (
            <div key={`${logo.id}-${idx}`} className="flex-shrink-0 mx-10 sm:mx-16 group">
              <div
                className="h-8 w-24 sm:w-28 flex items-center justify-center text-foreground/40 hover:text-foreground transition-all duration-300"
                title={logo.name}
              >
                <LogoIcon id={logo.id} className="h-6 w-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
