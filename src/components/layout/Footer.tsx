'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  tagline: 'Designed in San Francisco',
  copyright: '© 2025 Paper. All rights reserved.',
  ctaText: 'Start for free',
  ctaHref: '/signup',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Integrations', href: '/integrations' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'API Reference', href: '/api' },
        { label: 'Status', href: '/status' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
      ],
    },
  ],
  socialLinks: [
    { platform: 'twitter', href: 'https://twitter.com/paper' },
    { platform: 'linkedin', href: 'https://linkedin.com/company/paper' },
    { platform: 'github', href: 'https://github.com/paper' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'h-5 w-5';
  switch (platform) {
    case 'twitter':
      return <Twitter className={iconClass} />;
    case 'linkedin':
      return <Linkedin className={iconClass} />;
    case 'github':
      return <Github className={iconClass} />;
    default:
      return null;
  }
};

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-foreground text-background relative overflow-hidden">
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                           linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left section - Brand & CTA */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight">Paper</h2>
                <p className="text-background/60 text-sm" data-editable="tagline">
                  {config.tagline}
                </p>
              </div>

              <Button
                onClick={() => navigate(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-background text-foreground hover:bg-background/90 rounded-md px-6 py-2.5 text-sm font-medium transition-colors"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>

              {/* Social links */}
              <div className="flex items-center gap-4 pt-4">
                {config.socialLinks.map((social, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    className="text-background/50 hover:text-background transition-colors duration-200"
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    <SocialIcon platform={social.platform} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right section - Navigation columns */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {config.columns.map((column, colIdx) => (
                  <div key={colIdx} className="space-y-4">
                    <h3
                      className="text-xs font-medium uppercase tracking-[0.05em] text-background/40"
                      data-editable={`columns[${colIdx}].title`}
                    >
                      {column.title}
                    </h3>
                    <ul className="space-y-3">
                      {column.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <button
                            onClick={() => navigate(link.href)}
                            data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                            data-href={link.href}
                            className="text-sm text-background/60 hover:text-background transition-colors duration-200"
                          >
                            <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                              {link.label}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-background/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40" data-editable="copyright">
            {config.copyright}
          </p>
          <p className="text-xs text-background/30">Infrastructure for the modern web.</p>
        </div>
      </div>
    </footer>
  );
}
