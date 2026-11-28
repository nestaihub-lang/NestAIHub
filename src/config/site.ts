export interface SiteConfig {
  name: string;
  tagline: string;
  domain: string;
  url: string;
  description: string;
  /**
   * Owner-configurable contact email.
   * Replace with your real domain email before publishing.
   */
  contactEmail: string;
  /**
   * Optional Google Analytics 4 Measurement ID (e.g., "G-XXXXXXXXXX").
   * Leave empty to disable analytics completely.
   */
  googleAnalyticsId: string;
  /**
   * Optional Google Search Console verification meta content.
   * Leave empty until verified.
   */
  googleSiteVerification: string;
  /**
   * Optional Google AdSense Publisher ID (e.g., "ca-pub-XXXXXXXXXXXXXXXX").
   * Leave empty until approved and configured. No ad scripts or fake ads are rendered when empty.
   */
  adsensePublisherId: string;
  /**
   * Toggle ad slot containers when AdSense is active.
   */
  enableAdSlots: boolean;
  /**
   * Featured tool slugs shown on the homepage.
   */
  featuredToolSlugs: string[];
  popularToolSlugs: string[];
  authorName: string;
  copyrightYear: number;
}

export const siteConfig: SiteConfig = {
  name: 'NestAIHub',
  tagline: 'Smart Tools. Better Productivity.',
  domain: 'nestaihub.com',
  url: 'https://nestaihub.com',
  description:
    'Discover powerful free online tools and practical AI resources to simplify your everyday writing, SEO, development, image, and calculation tasks.',
  contactEmail: 'contact@nestaihub.com',
  googleAnalyticsId: '',
  googleSiteVerification: '',
  adsensePublisherId: '',
  enableAdSlots: false,
  popularToolSlugs: [
    'word-counter',
    'json-formatter',
    'image-compressor',
    'qr-code-generator',
    'password-generator',
    'case-converter',
  ],
  featuredToolSlugs: [
    'csv-to-json',
    'image-resizer',
    'meta-description-checker',
    'text-diff-checker',
  ],
  authorName: 'NestAIHub Editorial Team',
  copyrightYear: 2026,
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'AI Tools', href: '/categories/ai-tools' },
  { label: 'All Tools', href: '/tools' },
  { label: 'Categories', href: '/categories' },
  { label: 'Blog', href: '/blog' },
  { label: 'About Us', href: '/about' },
];
