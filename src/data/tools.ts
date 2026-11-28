export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolExample {
  label: string;
  input: string;
  output: string;
}

export interface ToolMeta {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  categories: string[];
  icon: string;
  intro: string;
  instructions: string[];
  examples: ToolExample[];
  features: string[];
  benefits: string[];
  limitations: string[];
  faqs: ToolFAQ[];
  relatedSlugs: string[];
  relatedArticles: string[];
}

export const toolsData: ToolMeta[] = [
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortDescription: 'Count words, characters, sentences, paragraphs, and estimate reading time in real time.',
    category: 'text-tools',
    categories: ['text-tools', 'seo-tools'],
    icon: 'file-text',
    intro:
      'Quickly measure the length and structure of essays, blog posts, emails, or social captions directly in your browser without uploading your text.',
    instructions: [
      'Type or paste your text into the editor box.',
      'View live counts for words, characters (with and without spaces), sentences, and paragraphs.',
      'Check the estimated reading time based on an average 200 words per minute pace.',
      'Use Copy Text or Reset to start a fresh draft.',
    ],
    examples: [
      {
        label: 'Short Blog Paragraph',
        input: 'Smart tools save time every day. Clear writing improves reader trust.',
        output: '11 words, 69 characters, 2 sentences, 1 paragraph (~1 min read)',
      },
    ],
    features: [
      'Instant live counting as you type or paste',
      'Separate counts for characters with and without spaces',
      'Sentence and paragraph breakdown',
      'Estimated reading time calculation',
    ],
    benefits: [
      'Helps meet essay, assignment, and editorial word targets',
      '100% local browser processing for privacy',
      'Zero sign-up or usage limits',
    ],
    limitations: [
      'Hyphenated words or unusual punctuation may be counted slightly differently than in desktop word processors.',
      'Reading time is an estimate; technical content usually takes longer to read.',
    ],
    faqs: [
      {
        question: 'Is my text stored or sent to a server?',
        answer: 'No. All counting runs locally inside your web browser and disappears when you close or reset the page.',
      },
      {
        question: 'How is reading time calculated?',
        answer: 'It divides total words by an average adult reading speed of 200 words per minute.',
      },
    ],
    relatedSlugs: ['character-counter', 'reading-time-calculator', 'case-converter'],
    relatedArticles: ['how-to-use-a-word-counter-effectively', 'how-to-improve-website-content-quality'],
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    shortDescription: 'Measure exact character counts with and without spaces for social posts, titles, and forms.',
    category: 'text-tools',
    categories: ['text-tools', 'seo-tools'],
    icon: 'file-text',
    intro:
      'Stay within strict character limits for headlines, SMS messages, meta titles, and social media bios with instant, accurate character tracking.',
    instructions: [
      'Enter or paste your text into the input box.',
      'Compare Characters (with spaces) and Characters (without spaces) side by side.',
      'Monitor common platform limits like 160 characters for meta descriptions or 280 for short posts.',
    ],
    examples: [
      {
        label: 'Headline Check',
        input: 'Free Online Tools for Smarter Work',
        output: '34 characters with spaces, 29 characters without spaces, 6 words',
      },
    ],
    features: [
      'Live character count with spaces',
      'Live character count without spaces',
      'Word and line count summary',
      'One-click copy and reset',
    ],
    benefits: [
      'Prevents truncated headlines and social captions',
      'Instant feedback without page reloads',
    ],
    limitations: [
      'Emojis and surrogate-pair Unicode characters may count as two code units in some legacy systems.',
    ],
    faqs: [
      {
        question: 'Do spaces and line breaks count as characters?',
        answer: 'Yes, in the "With Spaces" metric. Use "Without Spaces" when only visible characters matter.',
      },
    ],
    relatedSlugs: ['word-counter', 'meta-description-checker', 'text-cleaner'],
    relatedArticles: ['how-to-write-seo-friendly-meta-descriptions', 'how-to-use-a-word-counter-effectively'],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    shortDescription: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, and tOGGLE cASE.',
    category: 'text-tools',
    categories: ['text-tools'],
    icon: 'file-text',
    intro:
      'Fix accidental Caps Lock typing or format headings consistently in one click with support for five practical text casing modes.',
    instructions: [
      'Paste or type your text into the input area.',
      'Click any conversion button: UPPERCASE, lowercase, Title Case, Sentence case, or Toggle Case.',
      'Copy the converted text or reset to start over.',
    ],
    examples: [
      {
        label: 'Title Case Formatting',
        input: 'how to write better prompts for ai tools',
        output: 'How To Write Better Prompts For Ai Tools',
      },
    ],
    features: [
      'Five instant casing transformations',
      'Preserves line breaks and punctuation',
      'Copy to clipboard button',
    ],
    benefits: [
      'Saves manual retyping when fixing headings or spreadsheets',
      'Works completely offline once loaded',
    ],
    limitations: [
      'Title Case capitalizes every word; brand acronyms like "AI" or "SEO" should be reviewed manually.',
    ],
    faqs: [
      {
        question: 'What is the difference between Sentence case and Title Case?',
        answer: 'Sentence case capitalizes only the first letter of each sentence, whereas Title Case capitalizes the first letter of each word.',
      },
    ],
    relatedSlugs: ['text-cleaner', 'url-slug-generator', 'word-counter'],
    relatedArticles: ['how-to-improve-website-content-quality'],
  },
  {
    slug: 'text-cleaner',
    name: 'Text Cleaner',
    shortDescription: 'Remove extra spaces, strip blank lines, trim whitespace, and clean messy copied text.',
    category: 'text-tools',
    categories: ['text-tools'],
    icon: 'file-text',
    intro:
      'Clean up text copied from PDFs, emails, or web pages by stripping redundant spaces, empty lines, and unwanted special characters.',
    instructions: [
      'Paste messy text into the input field.',
      'Choose cleaning options such as Trim Lines, Remove Extra Spaces, Remove Blank Lines, or Strip Special Characters.',
      'Click Clean Text and copy the neat output.',
    ],
    examples: [
      {
        label: 'Whitespace Cleanup',
        input: 'Hello    world!  \n\n\n  Clean   text.  ',
        output: 'Hello world!\nClean text.',
      },
    ],
    features: [
      'Collapse multiple consecutive spaces into one',
      'Remove empty or whitespace-only lines',
      'Trim leading and trailing spaces per line',
      'Optional special character removal',
    ],
    benefits: [
      'Fixes broken formatting from PDF and spreadsheet copies',
      'Prepares clean text for CMS editors or code',
    ],
    limitations: [
      'Enabling "Strip Special Characters" removes punctuation as well as symbols, so leave it unchecked if you need punctuation.',
    ],
    faqs: [
      {
        question: 'Will Text Cleaner delete my line breaks?',
        answer: 'Only blank lines are removed when "Remove Blank Lines" is checked; single line breaks between paragraphs remain intact.',
      },
    ],
    relatedSlugs: ['duplicate-line-remover', 'case-converter', 'word-counter'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    shortDescription: 'Identify and remove duplicate lines from lists while preserving the original order.',
    category: 'text-tools',
    categories: ['text-tools', 'developer-tools'],
    icon: 'file-text',
    intro:
      'Deduplicate keyword lists, email exports, URLs, or log lines in seconds while keeping the first occurrence in its exact original position.',
    instructions: [
      'Paste your multi-line list into the input box.',
      'Toggle case sensitivity or whitespace trimming if needed.',
      'Click Remove Duplicates to see unique lines and how many duplicates were removed.',
    ],
    examples: [
      {
        label: 'Keyword List Deduplication',
        input: 'ai tools\nseo tools\nai tools\nword counter',
        output: 'ai tools\nseo tools\nword counter (1 duplicate removed)',
      },
    ],
    features: [
      'Preserves original line order',
      'Optional case-insensitive matching',
      'Shows original count, unique count, and removed count',
    ],
    benefits: [
      'Ideal for cleaning CSV columns, keyword lists, and tag sets',
      'Fast local processing even on thousands of lines',
    ],
    limitations: [
      'Very large files (tens of megabytes) may slow down browser memory.',
    ],
    faqs: [
      {
        question: 'Does it sort my lines alphabetically?',
        answer: 'No, by default it preserves your original order so your list structure stays intact.',
      },
    ],
    relatedSlugs: ['text-cleaner', 'csv-to-json', 'text-diff-checker'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter and Validator',
    shortDescription: 'Format, minify, and validate JSON data with clear syntax error messages.',
    category: 'developer-tools',
    categories: ['developer-tools', 'seo-tools'],
    icon: 'code',
    intro:
      'Beautify minified API responses, validate configuration files, and spot syntax mistakes quickly with local JSON parsing.',
    instructions: [
      'Paste your raw JSON string into the input box.',
      'Select indentation (2 spaces, 4 spaces, or Minify).',
      'Click Format / Validate to view clean JSON or exact syntax error details.',
    ],
    examples: [
      {
        label: 'Pretty-Print JSON',
        input: '{"name":"NestAIHub","free":true}',
        output: '{\n  "name": "NestAIHub",\n  "free": true\n}',
      },
    ],
    features: [
      'Validates strict JSON syntax using native JSON.parse',
      '2-space, 4-space, and minified output options',
      'Displays clear error messages for invalid JSON',
      'Copy and download .json file support',
    ],
    benefits: [
      'Helps developers debug APIs and config files safely',
      'Sensitive payloads never leave your computer',
    ],
    limitations: [
      'Comments and trailing commas (JSON5/JSONC) are not valid standard JSON and will trigger an error.',
    ],
    faqs: [
      {
        question: 'Why does my JavaScript object fail validation?',
        answer: 'Standard JSON requires double quotes around all property names and string values, and forbids trailing commas.',
      },
    ],
    relatedSlugs: ['csv-to-json', 'base64-encoder-decoder', 'text-diff-checker'],
    relatedArticles: ['what-is-a-json-formatter-and-how-does-it-work', 'how-to-convert-csv-files-into-json'],
  },
  {
    slug: 'csv-to-json',
    name: 'CSV to JSON Converter',
    shortDescription: 'Paste CSV text or upload a .csv file to convert rows into structured JSON and download.',
    category: 'developer-tools',
    categories: ['developer-tools'],
    icon: 'code',
    intro:
      'Transform spreadsheet exports and comma-separated data into clean JSON arrays ready for web apps, scripts, or APIs.',
    instructions: [
      'Paste CSV text or upload a .csv file from your device.',
      'Keep "First row is header" checked to use column names as JSON keys.',
      'Click Convert to JSON, then copy or download the .json output.',
    ],
    examples: [
      {
        label: 'Simple Table Conversion',
        input: 'name,category\nWord Counter,Text\nJSON Formatter,Developer',
        output: '[\n  { "name": "Word Counter", "category": "Text" },\n  { "name": "JSON Formatter", "category": "Developer" }\n]',
      },
    ],
    features: [
      'Supports both pasted CSV and local file upload',
      'Handles quoted fields containing commas',
      'Download output as data.json',
    ],
    benefits: [
      'Eliminates manual data reformatting for developers and analysts',
      'Zero server upload for private spreadsheets',
    ],
    limitations: [
      'Expects standard comma-delimited CSV; semicolon-delimited files should replace semicolons first.',
    ],
    faqs: [
      {
        question: 'Can it handle commas inside quoted values?',
        answer: 'Yes, the parser respects double-quoted CSV fields containing commas.',
      },
    ],
    relatedSlugs: ['json-formatter', 'duplicate-line-remover', 'base64-encoder-decoder'],
    relatedArticles: ['how-to-convert-csv-files-into-json', 'what-is-a-json-formatter-and-how-does-it-work'],
  },
  {
    slug: 'url-slug-generator',
    name: 'URL Slug Generator',
    shortDescription: 'Convert article titles and phrases into clean, lowercase, SEO-friendly URL slugs.',
    category: 'seo-tools',
    categories: ['seo-tools', 'text-tools'],
    icon: 'search',
    intro:
      'Create readable, hyphenated URL slugs from page titles by removing special characters, extra spaces, and accents.',
    instructions: [
      'Type or paste your page title or headline.',
      'Optionally choose hyphen (-) or underscore (_) as separator.',
      'Copy the generated slug directly into your CMS or router.',
    ],
    examples: [
      {
        label: 'Blog Title to Slug',
        input: '10 Best Free AI Tools for Students (2026 Guide!)',
        output: '10-best-free-ai-tools-for-students-2026-guide',
      },
    ],
    features: [
      'Converts accented Latin characters to ASCII equivalents',
      'Strips punctuation and collapses repeated separators',
      'Instant live preview and one-click copy',
    ],
    benefits: [
      'Improves URL readability for both users and search engines',
      'Prevents broken URLs caused by spaces or symbols',
    ],
    limitations: [
      'Does not automatically remove stop words unless you edit them out manually.',
    ],
    faqs: [
      {
        question: 'Should I use hyphens or underscores in URL slugs?',
        answer: 'Google recommends hyphens (-) as word separators in URLs rather than underscores.',
      },
    ],
    relatedSlugs: ['meta-description-checker', 'case-converter', 'text-cleaner'],
    relatedArticles: ['what-is-a-url-slug-and-why-does-it-matter', 'how-to-write-seo-friendly-meta-descriptions'],
  },
  {
    slug: 'meta-description-checker',
    name: 'Meta Description Length Checker',
    shortDescription: 'Test SEO meta titles and descriptions with live character counts and search snippet preview.',
    category: 'seo-tools',
    categories: ['seo-tools'],
    icon: 'search',
    intro:
      'Preview how your page title, URL, and meta description appear in search results and avoid unwanted truncation.',
    instructions: [
      'Enter your SEO title, URL path, and meta description.',
      'Watch the color-coded character guidance (recommended ~50–60 for titles, ~120–160 for descriptions).',
      'Refine your copy using the live search result preview card.',
    ],
    examples: [
      {
        label: 'Balanced Meta Description',
        input: 'Discover 20 free browser-based online tools for writing, SEO, images, and calculations at NestAIHub.',
        output: '97 characters — Clear and concise without truncation.',
      },
    ],
    features: [
      'Live Google-style search snippet preview',
      'Title and description length guidance',
      'Copy buttons for quick CMS pasting',
    ],
    benefits: [
      'Helps improve click-through clarity before publishing',
      'Catches overly long descriptions early',
    ],
    limitations: [
      'Search engines measure display width in pixels and may still rewrite snippets based on a user query.',
    ],
    faqs: [
      {
        question: 'What is the ideal meta description length?',
        answer: 'Aim for 120 to 155 characters so the core message remains visible on both desktop and mobile screens.',
      },
    ],
    relatedSlugs: ['url-slug-generator', 'character-counter', 'word-counter'],
    relatedArticles: ['how-to-write-seo-friendly-meta-descriptions', 'what-is-a-url-slug-and-why-does-it-matter'],
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder and Decoder',
    shortDescription: 'Safely encode plain text to Base64 or decode Base64 strings back to UTF-8 text.',
    category: 'developer-tools',
    categories: ['developer-tools'],
    icon: 'code',
    intro:
      'Encode UTF-8 text strings into Base64 format or decode Base64 payloads back into readable text with safe error handling.',
    instructions: [
      'Choose Encode or Decode mode.',
      'Paste your input text or Base64 string.',
      'Copy the result or check the validation message if the Base64 input is malformed.',
    ],
    examples: [
      {
        label: 'UTF-8 Encoding',
        input: 'NestAIHub',
        output: 'TmVzdEFJSHVi',
      },
    ],
    features: [
      'Full UTF-8 character support (including emojis and non-ASCII text)',
      'Safe validation for malformed Base64 strings',
      'Instant swap between input and output',
    ],
    benefits: [
      'Useful for debugging API headers, data URIs, and config tokens',
      'Runs locally so secrets are never transmitted',
    ],
    limitations: [
      'Base64 is an encoding format, not encryption—never use it to hide sensitive passwords.',
    ],
    faqs: [
      {
        question: 'Does Base64 encrypt my data?',
        answer: 'No. Anyone can decode Base64. It is only meant for representing binary or text data safely in text-only channels.',
      },
    ],
    relatedSlugs: ['json-formatter', 'csv-to-json', 'password-generator'],
    relatedArticles: ['what-is-a-json-formatter-and-how-does-it-work'],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    shortDescription: 'Resize PNG, JPEG, and WebP images to custom pixel dimensions locally in your browser.',
    category: 'image-tools',
    categories: ['image-tools'],
    icon: 'image',
    intro:
      'Change image width and height with optional aspect-ratio locking using your browser Canvas API—no files are ever uploaded.',
    instructions: [
      'Upload an image (PNG, JPEG, WebP, GIF, or BMP).',
      'Enter your target width and height (keep Lock Aspect Ratio checked to prevent stretching).',
      'Click Resize Image, preview the result, and download.',
    ],
    examples: [
      {
        label: 'Blog Thumbnail Resize',
        input: '1920 x 1080 image -> Width set to 800 with aspect ratio locked',
        output: '800 x 450 resized PNG/JPEG ready for download',
      },
    ],
    features: [
      'Aspect ratio lock toggle',
      'Original vs. new dimension display',
      'Output format selection (PNG, JPEG, WebP)',
    ],
    benefits: [
      'Reduces oversized photos to exact web dimensions',
      'Private local processing via HTML5 Canvas',
    ],
    limitations: [
      'Animated GIFs will export as a single static frame because Canvas draws one frame at a time.',
    ],
    faqs: [
      {
        question: 'Are my photos uploaded to a cloud server?',
        answer: 'No. Resizing happens entirely inside your browser memory using the HTML5 Canvas API.',
      },
    ],
    relatedSlugs: ['image-compressor', 'image-format-converter', 'qr-code-generator'],
    relatedArticles: ['how-to-compress-images-without-losing-too-much-quality'],
  },
  {
    slug: 'image-format-converter',
    name: 'Image Format Converter',
    shortDescription: 'Convert images locally between PNG, JPEG, and WebP formats with instant download.',
    category: 'image-tools',
    categories: ['image-tools'],
    icon: 'image',
    intro:
      'Switch image files to modern WebP for faster websites, PNG for transparency, or JPEG for universal compatibility.',
    instructions: [
      'Select an image file from your computer or phone.',
      'Choose the target output format: PNG, JPEG, or WebP.',
      'Click Convert and download the converted file.',
    ],
    examples: [
      {
        label: 'PNG to WebP',
        input: 'screenshot.png (420 KB)',
        output: 'screenshot.webp (converted locally for web use)',
      },
    ],
    features: [
      'Supports PNG, JPEG, and WebP output',
      'Quality slider for JPEG and WebP',
      'Displays clear format notes (e.g., JPEG does not keep transparency)',
    ],
    benefits: [
      'Quickly prepares WebP assets to improve page speed',
      'No software installation required',
    ],
    limitations: [
      'Converting a transparent PNG to JPEG fills transparent pixels with a white background.',
    ],
    faqs: [
      {
        question: 'Which format should I choose for website images?',
        answer: 'WebP offers smaller file sizes for most web photos and graphics, while PNG is best when lossless transparency is required.',
      },
    ],
    relatedSlugs: ['image-compressor', 'image-resizer', 'qr-code-generator'],
    relatedArticles: ['how-to-compress-images-without-losing-too-much-quality'],
  },
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortDescription: 'Compress JPEG and WebP images locally with adjustable quality and size comparison.',
    category: 'image-tools',
    categories: ['image-tools', 'seo-tools'],
    icon: 'image',
    intro:
      'Shrink image file sizes directly in your browser to speed up websites and save storage while comparing original vs. compressed sizes.',
    instructions: [
      'Upload an image file.',
      'Adjust the quality slider (70%–85% usually balances size and clarity well).',
      'Compare original vs. compressed size and download the optimized file.',
    ],
    examples: [
      {
        label: 'WebP Compression at 80% Quality',
        input: 'photo.jpg (1.2 MB)',
        output: 'photo-compressed.webp (~260 KB, ~78% smaller)',
      },
    ],
    features: [
      'Adjustable quality slider from 10% to 100%',
      'Exact before/after file size and percentage savings',
      'Side-by-side visual preview',
    ],
    benefits: [
      'Improves Core Web Vitals and page load times',
      'Zero file uploads to external servers',
    ],
    limitations: [
      'PNG is lossless in browser Canvas export, so select WebP or JPEG output for maximum size reduction.',
    ],
    faqs: [
      {
        question: 'Why did my PNG not shrink much?',
        answer: 'Browser Canvas exports PNG losslessly. Switch the output format to WebP or JPEG to apply lossy compression.',
      },
    ],
    relatedSlugs: ['image-resizer', 'image-format-converter', 'meta-description-checker'],
    relatedArticles: ['how-to-compress-images-without-losing-too-much-quality'],
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    shortDescription: 'Generate crisp QR codes from URLs or text locally and download as a PNG image.',
    category: 'image-tools',
    categories: ['image-tools', 'developer-tools'],
    icon: 'image',
    intro:
      'Create scannable QR codes for website links, Wi-Fi notes, event flyers, or contact text using a locally bundled QR generator.',
    instructions: [
      'Enter any URL, text, or short message.',
      'Adjust QR code size if needed.',
      'Preview the QR code immediately and click Download PNG.',
    ],
    examples: [
      {
        label: 'Website URL QR',
        input: 'https://nestaihub.com',
        output: 'Downloadable 300x300px PNG QR code',
      },
    ],
    features: [
      'Locally bundled open-source QR library (no external API)',
      'Customizable pixel size',
      'Instant PNG download',
    ],
    benefits: [
      'Static QR codes never expire and contain no tracking redirects',
      'Works reliably for print and digital sharing',
    ],
    limitations: [
      'Very long text creates dense QR patterns that are harder for older cameras to scan.',
    ],
    faqs: [
      {
        question: 'Do these QR codes expire?',
        answer: 'No. They encode your URL or text directly into the pattern with no third-party redirect service.',
      },
    ],
    relatedSlugs: ['url-slug-generator', 'image-resizer', 'password-generator'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortDescription: 'Calculate percentages, percentage of a number, and percentage increase or decrease.',
    category: 'calculator-tools',
    categories: ['calculator-tools'],
    icon: 'calculator',
    intro:
      'Solve everyday percentage math—discounts, tax rates, growth metrics, and score shares—with clear formulas and instant results.',
    instructions: [
      'Choose the calculation mode: X% of Y, X is what % of Y, or Percentage Change.',
      'Enter your numbers into the fields.',
      'View the calculated result and formula breakdown immediately.',
    ],
    examples: [
      {
        label: 'Percentage Increase',
        input: 'From 120 to 150',
        output: '+25% increase',
      },
    ],
    features: [
      'Three essential percentage calculators in one workspace',
      'Input validation for zero-division cases',
      'Reset button for quick recalculation',
    ],
    benefits: [
      'Eliminates mental math errors in finance, shopping, and reporting',
      'Shows clear positive/negative change direction',
    ],
    limitations: [
      'Percentage change from an initial value of 0 is mathematically undefined.',
    ],
    faqs: [
      {
        question: 'How is percentage change calculated?',
        answer: 'It uses ((New Value - Old Value) / |Old Value|) × 100.',
      },
    ],
    relatedSlugs: ['student-marks-calculator', 'age-calculator', 'reading-time-calculator'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortDescription: 'Calculate exact age in years, months, and days from any date of birth.',
    category: 'calculator-tools',
    categories: ['calculator-tools'],
    icon: 'calculator',
    intro:
      'Find your exact age or the duration between two dates broken down into years, months, days, and total days.',
    instructions: [
      'Select your Date of Birth.',
      'Optionally change the "Calculate Age As Of" date (defaults to today).',
      'View exact years, months, days, and days until next birthday.',
    ],
    examples: [
      {
        label: 'Exact Age Breakdown',
        input: 'DOB: 2000-05-15, Target: 2026-11-28',
        output: '26 years, 6 months, 13 days',
      },
    ],
    features: [
      'Accounts for varying month lengths and leap years',
      'Custom target date option',
      'Displays total months and total days lived',
    ],
    benefits: [
      'Helpful for forms, school admissions, and milestone planning',
      'Instant accurate calendar math',
    ],
    limitations: [
      'Requires the target date to be on or after the date of birth.',
    ],
    faqs: [
      {
        question: 'Does the calculator handle leap years?',
        answer: 'Yes, it uses calendar month and leap-year rules to compute exact days.',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'student-marks-calculator', 'reading-time-calculator'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'student-marks-calculator',
    name: 'Student Marks Calculator',
    shortDescription: 'Calculate obtained marks percentage and optional letter grade with transparent rules.',
    category: 'calculator-tools',
    categories: ['calculator-tools'],
    icon: 'calculator',
    intro:
      'Quickly compute exam percentages from obtained and total marks, with an optional standard grading scale for quick academic reference.',
    instructions: [
      'Enter Obtained Marks and Total Marks (must be greater than 0).',
      'Optionally enable Grade Calculation to see a standard letter grade.',
      'Review the percentage, grade, and grading scale table below.',
    ],
    examples: [
      {
        label: 'Exam Result',
        input: 'Obtained: 435, Total: 500',
        output: '87.00% (Grade A on the standard scale)',
      },
    ],
    features: [
      'Exact percentage to two decimal places',
      'Optional transparent grading scale (A+ >= 90%, A >= 80%, B >= 70%, C >= 60%, D >= 50%, F < 50%)',
      'Validates that obtained marks do not exceed total marks',
    ],
    benefits: [
      'Saves time for students, parents, and teachers',
      'Clearly states the grading rules used',
    ],
    limitations: [
      'Schools and universities use different grading thresholds; always verify against your institution’s official rubric.',
    ],
    faqs: [
      {
        question: 'Which grading scale does this tool use?',
        answer: 'It uses a general reference scale (90%+ A+, 80–89% A, 70–79% B, 60–69% C, 50–59% D, below 50% F), which you can toggle off if you only need the percentage.',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'age-calculator', 'reading-time-calculator'],
    relatedArticles: ['best-free-ai-tools-for-students', 'how-to-use-ai-responsibly-for-learning'],
  },
  {
    slug: 'reading-time-calculator',
    name: 'Reading Time Calculator',
    shortDescription: 'Estimate how long an article or speech takes to read with adjustable WPM speed.',
    category: 'calculator-tools',
    categories: ['calculator-tools', 'text-tools'],
    icon: 'calculator',
    intro:
      'Plan blog posts, newsletters, and presentations by estimating reading or speaking duration at your chosen words-per-minute speed.',
    instructions: [
      'Paste your article, script, or speech.',
      'Adjust the reading speed slider (e.g., 130 WPM for speaking, 200 WPM for average reading, 260 WPM for fast reading).',
      'See the estimated minutes and seconds immediately.',
    ],
    examples: [
      {
        label: 'Blog Post Estimate',
        input: '1,200 words at 200 WPM',
        output: '6 minutes 0 seconds',
      },
    ],
    features: [
      'Adjustable speed from 100 to 350 WPM',
      'Preset buttons for Slow, Average, Fast, and Speaking pace',
      'Displays exact minutes and seconds plus word count',
    ],
    benefits: [
      'Helps writers add accurate reading time badges to posts',
      'Useful for timing presentations and video scripts',
    ],
    limitations: [
      'Dense code blocks, tables, or math equations increase actual reading time.',
    ],
    faqs: [
      {
        question: 'What is a typical reading speed?',
        answer: 'Most adults read non-fiction silently at around 180 to 220 words per minute, while speaking aloud averages 130 to 150 WPM.',
      },
    ],
    relatedSlugs: ['word-counter', 'character-counter', 'percentage-calculator'],
    relatedArticles: ['how-to-use-a-word-counter-effectively', 'how-to-improve-website-content-quality'],
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    shortDescription: 'Generate strong random passwords locally using browser cryptographic randomness.',
    category: 'calculator-tools',
    categories: ['calculator-tools', 'developer-tools'],
    icon: 'calculator',
    intro:
      'Create unpredictable, high-entropy passwords using window.crypto.getRandomValues() directly on your device—nothing is transmitted or logged.',
    instructions: [
      'Choose your desired password length (8 to 64 characters; 16+ is recommended).',
      'Select character sets: Uppercase, Lowercase, Numbers, and Symbols.',
      'Click Generate Password and copy it to your password manager.',
    ],
    examples: [
      {
        label: '16-Character Mixed Password',
        input: 'Length 16, Upper + Lower + Numbers + Symbols',
        output: 'Randomly generated 16-character string (unique each click)',
      },
    ],
    features: [
      'Uses Web Crypto API (crypto.getRandomValues) with rejection sampling to avoid modulo bias',
      'Customizable length and character types',
      'Basic strength indicator based on length and character pool',
    ],
    benefits: [
      'Zero server involvement—passwords exist only in your browser tab',
      'Helps prevent password reuse across accounts',
    ],
    limitations: [
      'Always store generated passwords in a trusted password manager; NestAIHub does not save them.',
    ],
    faqs: [
      {
        question: 'Is this safe to use for real accounts?',
        answer: 'Yes. Passwords are generated locally using the browser’s cryptographic random number generator and are never sent anywhere.',
      },
    ],
    relatedSlugs: ['base64-encoder-decoder', 'json-formatter', 'qr-code-generator'],
    relatedArticles: ['best-free-online-productivity-tools'],
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    shortDescription: 'Compare two text blocks line by line to highlight additions, removals, and unchanged lines.',
    category: 'developer-tools',
    categories: ['developer-tools', 'text-tools'],
    icon: 'code',
    intro:
      'Spot edits between two drafts, config files, or code snippets with clear green additions and red removals.',
    instructions: [
      'Paste the Original Text in the left box and the Modified Text in the right box.',
      'Optionally ignore whitespace differences.',
      'Click Compare Texts to inspect line-by-line additions and removals.',
    ],
    examples: [
      {
        label: 'Draft Comparison',
        input: 'Original: "Free online tools"\nModified: "Free browser-based online tools"',
        output: 'Highlights removed line and added line with summary counts',
      },
    ],
    features: [
      'Line-by-line LCS diff algorithm',
      'Summary of added, removed, and unchanged lines',
      'Optional whitespace-trimmed comparison',
    ],
    benefits: [
      'Quickly review article revisions or JSON/config changes without installing desktop diff tools',
      '100% client-side comparison',
    ],
    limitations: [
      'Extremely large files (over 5,000 lines) may take a moment to compute in the browser.',
    ],
    faqs: [
      {
        question: 'How does it handle reordered lines?',
        answer: 'It uses a longest common subsequence (LCS) line diff, marking deleted lines in red and newly inserted lines in green.',
      },
    ],
    relatedSlugs: ['duplicate-line-remover', 'json-formatter', 'text-cleaner'],
    relatedArticles: ['how-to-improve-website-content-quality'],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return toolsData.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: string): ToolMeta[] {
  return toolsData.filter((t) => t.categories.includes(categorySlug));
}
