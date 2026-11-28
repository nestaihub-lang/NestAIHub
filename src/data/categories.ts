export interface ToolCategory {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export const toolCategories: ToolCategory[] = [
  {
    slug: 'ai-tools',
    name: 'AI Tools',
    description: 'Practical AI guides, prompt-ready writing helpers, and productivity resources.',
    icon: 'sparkles',
  },
  {
    slug: 'text-tools',
    name: 'Text Tools',
    description: 'Word counters, character counters, case converters, and text cleaners.',
    icon: 'file-text',
  },
  {
    slug: 'seo-tools',
    name: 'SEO Tools',
    description: 'URL slug generators, meta description checkers, and content helpers.',
    icon: 'search',
  },
  {
    slug: 'developer-tools',
    name: 'Developer Tools',
    description: 'JSON formatters, CSV to JSON converters, Base64 encoders, and diff checkers.',
    icon: 'code',
  },
  {
    slug: 'image-tools',
    name: 'Image Tools',
    description: 'Local browser-based image resizers, compressors, converters, and QR generators.',
    icon: 'image',
  },
  {
    slug: 'calculator-tools',
    name: 'Calculator Tools',
    description: 'Percentage, age, student marks, reading time calculators, and password generators.',
    icon: 'calculator',
  },
];

export const blogCategories: string[] = [
  'AI Guides',
  'AI Reviews',
  'AI Comparisons',
  'AI for Students',
  'AI for Business',
  'Online Tools Tutorials',
  'Technology Guides',
];
