import fs from 'node:fs';
import path from 'node:path';

const featuredDir = path.resolve('public/images/blog/featured');
const diagramDir = path.resolve('public/images/blog/diagrams');
fs.mkdirSync(featuredDir, { recursive: true });
fs.mkdirSync(diagramDir, { recursive: true });

const svgWrap = (inner, bg = '#0F2744') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
  <rect width="800" height="450" rx="16" fill="${bg}"/>
  ${inner}
</svg>`;

const featured = {
  'how-to-use-ai-tools-for-everyday-productivity': svgWrap(`
    <circle cx="700" cy="80" r="130" fill="#10B981" fill-opacity="0.14"/>
    <rect x="64" y="68" width="320" height="314" rx="16" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <rect x="92" y="102" width="140" height="24" rx="12" fill="#10B981" fill-opacity="0.2"/>
    <text x="110" y="119" fill="#34D399" font-family="system-ui,sans-serif" font-size="13" font-weight="700">DAILY WORKFLOW</text>
    <rect x="92" y="148" width="264" height="52" rx="10" fill="#0B192E"/>
    <circle cx="118" cy="174" r="10" fill="#10B981"/>
    <path d="M113 174l3 3 7-7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="140" y="179" fill="#F1F5F9" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Draft &amp; Outline</text>
    <rect x="92" y="216" width="264" height="52" rx="10" fill="#0B192E"/>
    <circle cx="118" cy="242" r="10" fill="#10B981"/>
    <path d="M113 242l3 3 7-7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="140" y="247" fill="#F1F5F9" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Summarize Notes</text>
    <rect x="92" y="284" width="264" height="52" rx="10" fill="#0B192E"/>
    <circle cx="118" cy="310" r="10" fill="#10B981"/>
    <path d="M113 310l3 3 7-7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="140" y="315" fill="#F1F5F9" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Verify Locally</text>
    <rect x="420" y="96" width="316" height="258" rx="16" fill="#FFFFFF"/>
    <rect x="448" y="128" width="44" height="44" rx="12" fill="#10B981" fill-opacity="0.15"/>
    <path d="M470 138l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8z" fill="#0D9468"/>
    <text x="506" y="148" fill="#0F2744" font-family="system-ui,sans-serif" font-size="18" font-weight="800">AI + Browser Tools</text>
    <text x="506" y="168" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Smart Everyday Productivity</text>
    <rect x="448" y="196" width="260" height="14" rx="7" fill="#E2E8F0"/>
    <rect x="448" y="222" width="210" height="14" rx="7" fill="#E2E8F0"/>
    <rect x="448" y="248" width="240" height="14" rx="7" fill="#E2E8F0"/>
    <rect x="448" y="288" width="130" height="38" rx="9" fill="#0D9468"/>
    <text x="472" y="312" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="14" font-weight="700">Save Time</text>
  `),

  'how-to-write-better-prompts-for-ai-tools': svgWrap(`
    <rect x="72" y="56" width="656" height="338" rx="18" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <text x="108" y="102" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="22" font-weight="800">4-Part Prompt Builder</text>
    <rect x="108" y="128" width="280" height="86" rx="12" fill="#FFFFFF"/>
    <text x="128" y="156" fill="#0D9468" font-family="system-ui,sans-serif" font-size="13" font-weight="800">1. ROLE</text>
    <text x="128" y="182" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">"Act as a technical editor..."</text>
    <rect x="412" y="128" width="280" height="86" rx="12" fill="#FFFFFF"/>
    <text x="432" y="156" fill="#0D9468" font-family="system-ui,sans-serif" font-size="13" font-weight="800">2. TASK</text>
    <text x="432" y="182" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">"Summarize into 5 actions..."</text>
    <rect x="108" y="232" width="280" height="86" rx="12" fill="#FFFFFF"/>
    <text x="128" y="260" fill="#0D9468" font-family="system-ui,sans-serif" font-size="13" font-weight="800">3. CONTEXT</text>
    <text x="128" y="286" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">"Audience: non-technical..."</text>
    <rect x="412" y="232" width="280" height="86" rx="12" fill="#10B981"/>
    <text x="432" y="260" fill="#06281E" font-family="system-ui,sans-serif" font-size="13" font-weight="800">4. CONSTRAINTS</text>
    <text x="432" y="286" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="15" font-weight="700">"Bullets, under 120 words"</text>
    <text x="108" y="360" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="14">Clear Structure = Accurate AI Responses</text>
  `),

  'chatgpt-vs-gemini-features-differences-and-use-cases': svgWrap(`
    <rect x="64" y="64" width="308" height="322" rx="16" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <circle cx="114" cy="114" r="24" fill="#10B981" fill-opacity="0.2"/>
    <text x="102" y="121" fill="#34D399" font-family="system-ui,sans-serif" font-size="18" font-weight="800">A</text>
    <text x="152" y="112" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="20" font-weight="800">ChatGPT</text>
    <text x="152" y="132" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="13">Standalone Conversational Flow</text>
    <rect x="92" y="168" width="252" height="44" rx="8" fill="#0B192E"/>
    <text x="110" y="195" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="14">Custom Instructions</text>
    <rect x="92" y="226" width="252" height="44" rx="8" fill="#0B192E"/>
    <text x="110" y="253" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="14">Code &amp; Drafting Workflows</text>
    <rect x="92" y="284" width="252" height="44" rx="8" fill="#0B192E"/>
    <text x="110" y="311" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="14">Flexible Prompt Sessions</text>
    <circle cx="400" cy="225" r="28" fill="#10B981"/>
    <text x="387" y="232" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="18" font-weight="800">VS</text>
    <rect x="428" y="64" width="308" height="322" rx="16" fill="#FFFFFF"/>
    <circle cx="478" cy="114" r="24" fill="#0F2744" fill-opacity="0.1"/>
    <text x="467" y="121" fill="#0F2744" font-family="system-ui,sans-serif" font-size="18" font-weight="800">G</text>
    <text x="516" y="112" fill="#0F2744" font-family="system-ui,sans-serif" font-size="20" font-weight="800">Gemini</text>
    <text x="516" y="132" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Google Ecosystem Integration</text>
    <rect x="456" y="168" width="252" height="44" rx="8" fill="#F1F5F9"/>
    <text x="474" y="195" fill="#0F2744" font-family="system-ui,sans-serif" font-size="14">Docs, Gmail &amp; Drive Sync</text>
    <rect x="456" y="226" width="252" height="44" rx="8" fill="#F1F5F9"/>
    <text x="474" y="253" fill="#0F2744" font-family="system-ui,sans-serif" font-size="14">Google Search Grounding</text>
    <rect x="456" y="284" width="252" height="44" rx="8" fill="#F1F5F9"/>
    <text x="474" y="311" fill="#0F2744" font-family="system-ui,sans-serif" font-size="14">Cross-Workspace Context</text>
  `),

  'best-free-ai-tools-for-students': svgWrap(`
    <rect x="70" y="60" width="660" height="330" rx="18" fill="#F8FAFC"/>
    <rect x="70" y="60" width="660" height="64" rx="18" fill="#162D4D"/>
    <text x="104" y="100" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="20" font-weight="800">Student Study &amp; Productivity Toolkit</text>
    <rect x="104" y="152" width="184" height="204" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    <rect x="124" y="174" width="40" height="40" rx="10" fill="#10B981" fill-opacity="0.15"/>
    <text x="136" y="201" fill="#0D9468" font-family="system-ui,sans-serif" font-size="18" font-weight="800">1</text>
    <text x="124" y="242" fill="#0F2744" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Study Tutor</text>
    <text x="124" y="268" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Explain concepts</text>
    <text x="124" y="288" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">&amp; practice quizzes</text>
    <rect x="308" y="152" width="184" height="204" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    <rect x="328" y="174" width="40" height="40" rx="10" fill="#10B981" fill-opacity="0.15"/>
    <text x="340" y="201" fill="#0D9468" font-family="system-ui,sans-serif" font-size="18" font-weight="800">2</text>
    <text x="328" y="242" fill="#0F2744" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Note Summary</text>
    <text x="328" y="268" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Organize sources</text>
    <text x="328" y="288" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">&amp; lecture outlines</text>
    <rect x="512" y="152" width="184" height="204" rx="12" fill="#0F2744"/>
    <rect x="532" y="174" width="40" height="40" rx="10" fill="#10B981"/>
    <text x="544" y="201" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="18" font-weight="800">3</text>
    <text x="532" y="242" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Browser Tools</text>
    <text x="532" y="268" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="13">Word Counter &amp;</text>
    <text x="532" y="288" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="13">Marks Calculator</text>
  `),

  'how-to-use-ai-responsibly-for-learning': svgWrap(`
    <circle cx="400" cy="225" r="170" fill="#10B981" fill-opacity="0.12"/>
    <rect x="92" y="76" width="616" height="298" rx="18" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <path d="M400 118l72 28v56c0 52-31 94-72 112-41-18-72-60-72-112v-56l72-28z" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-width="3"/>
    <path d="M376 208l16 16 34-34" stroke="#34D399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="236" y="338" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="20" font-weight="800">Academic Integrity + AI Study</text>
    <rect x="122" y="138" width="170" height="120" rx="12" fill="#0B192E"/>
    <text x="142" y="172" fill="#34D399" font-family="system-ui,sans-serif" font-size="14" font-weight="700">DO</text>
    <text x="142" y="198" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Ask for analogies</text>
    <text x="142" y="220" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Practice quizzes</text>
    <text x="142" y="242" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Verify sources</text>
    <rect x="508" y="138" width="170" height="120" rx="12" fill="#0B192E"/>
    <text x="528" y="172" fill="#F87171" font-family="system-ui,sans-serif" font-size="14" font-weight="700">AVOID</text>
    <text x="528" y="198" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Copy-paste essays</text>
    <text x="528" y="220" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Unchecked cites</text>
    <text x="528" y="242" fill="#E2E8F0" font-family="system-ui,sans-serif" font-size="13">• Skipping policy</text>
  `),

  'free-ai-tools-for-small-businesses': svgWrap(`
    <rect x="64" y="60" width="672" height="330" rx="18" fill="#FFFFFF"/>
    <rect x="64" y="60" width="672" height="58" rx="18" fill="#162D4D"/>
    <text x="96" y="96" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="19" font-weight="800">Zero-Budget Small Business Stack</text>
    <rect x="96" y="146" width="190" height="210" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="116" y="182" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">COMMUNICATION</text>
    <text x="116" y="212" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="700">Email Templates</text>
    <text x="116" y="236" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Fast client replies</text>
    <rect x="116" y="264" width="150" height="64" rx="8" fill="#E2E8F0"/>
    <rect x="305" y="146" width="190" height="210" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="325" y="182" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">MARKETING</text>
    <text x="325" y="212" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="700">QR &amp; Web Images</text>
    <text x="325" y="236" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Static QR + WebP</text>
    <rect x="325" y="264" width="64" height="64" rx="8" fill="#0F2744"/>
    <rect x="337" y="276" width="16" height="16" fill="#10B981"/>
    <rect x="361" y="276" width="16" height="16" fill="#FFFFFF"/>
    <rect x="337" y="300" width="16" height="16" fill="#FFFFFF"/>
    <rect x="361" y="300" width="16" height="16" fill="#10B981"/>
    <rect x="514" y="146" width="190" height="210" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="534" y="182" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">OPERATIONS</text>
    <text x="534" y="212" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="700">Margins &amp; CSV</text>
    <text x="534" y="236" fill="#64748B" font-family="system-ui,sans-serif" font-size="13">Local calculations</text>
    <text x="534" y="308" fill="#0D9468" font-family="system-ui,sans-serif" font-size="28" font-weight="800">+25%</text>
  `),

  'canva-ai-features-and-practical-uses': svgWrap(`
    <rect x="72" y="56" width="656" height="338" rx="18" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <rect x="104" y="90" width="360" height="270" rx="12" fill="#FFFFFF"/>
    <rect x="128" y="114" width="312" height="120" rx="10" fill="#0F2744"/>
    <circle cx="180" cy="174" r="28" fill="#10B981"/>
    <rect x="228" y="154" width="180" height="16" rx="8" fill="#FFFFFF"/>
    <rect x="228" y="182" width="130" height="12" rx="6" fill="#94A3B8"/>
    <rect x="128" y="254" width="96" height="82" rx="8" fill="#F1F5F9"/>
    <rect x="236" y="254" width="96" height="82" rx="8" fill="#10B981" fill-opacity="0.15"/>
    <rect x="344" y="254" width="96" height="82" rx="8" fill="#F1F5F9"/>
    <text x="496" y="128" fill="#34D399" font-family="system-ui,sans-serif" font-size="14" font-weight="800">DESIGN WORKFLOW</text>
    <text x="496" y="162" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="22" font-weight="800">Canva AI</text>
    <text x="496" y="198" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="14">• Magic Design Layouts</text>
    <text x="496" y="226" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="14">• Magic Write Copy</text>
    <text x="496" y="254" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="14">• WebP Export Polish</text>
    <rect x="496" y="294" width="180" height="42" rx="10" fill="#10B981"/>
    <text x="526" y="320" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="14" font-weight="700">Export &amp; Optimize</text>
  `),

  'how-to-compress-images-without-losing-too-much-quality': svgWrap(`
    <rect x="64" y="64" width="672" height="322" rx="18" fill="#FFFFFF"/>
    <rect x="96" y="96" width="276" height="258" rx="12" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
    <text x="120" y="132" fill="#64748B" font-family="system-ui,sans-serif" font-size="14" font-weight="800">ORIGINAL PHOTO</text>
    <text x="120" y="172" fill="#0F2744" font-family="system-ui,sans-serif" font-size="34" font-weight="800">1.20 MB</text>
    <rect x="120" y="200" width="228" height="126" rx="8" fill="#CBD5E1"/>
    <circle cx="176" cy="246" r="20" fill="#94A3B8"/>
    <path d="M120 326l70-62 46 38 42-30 70 54H120z" fill="#64748B"/>
    <path d="M388 225h28" stroke="#10B981" stroke-width="5" stroke-linecap="round"/>
    <path d="M406 213l12 12-12 12" stroke="#10B981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="428" y="96" width="276" height="258" rx="12" fill="#0F2744"/>
    <text x="452" y="132" fill="#34D399" font-family="system-ui,sans-serif" font-size="14" font-weight="800">WEBP (80% QUALITY)</text>
    <text x="452" y="172" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="34" font-weight="800">260 KB</text>
    <rect x="452" y="200" width="228" height="126" rx="8" fill="#162D4D"/>
    <circle cx="508" cy="246" r="20" fill="#10B981"/>
    <path d="M452 326l70-62 46 38 42-30 70 54H452z" fill="#0D9468"/>
  `),

  'what-is-a-json-formatter-and-how-does-it-work': svgWrap(`
    <rect x="64" y="56" width="672" height="338" rx="16" fill="#0B192E" stroke="#2D4A73" stroke-width="2"/>
    <circle cx="100" cy="88" r="7" fill="#EF4444"/>
    <circle cx="124" cy="88" r="7" fill="#F59E0B"/>
    <circle cx="148" cy="88" r="7" fill="#10B981"/>
    <text x="180" y="93" fill="#94A3B8" font-family="monospace" font-size="14">data.json — Validated</text>
    <rect x="96" y="116" width="608" height="244" rx="10" fill="#132642"/>
    <text x="124" y="156" fill="#94A3B8" font-family="monospace" font-size="20">{</text>
    <text x="154" y="192" fill="#34D399" font-family="monospace" font-size="20">"brand":</text>
    <text x="274" y="192" fill="#FFFFFF" font-family="monospace" font-size="20">"NestAIHub",</text>
    <text x="154" y="228" fill="#34D399" font-family="monospace" font-size="20">"tools":</text>
    <text x="274" y="228" fill="#FBBF24" font-family="monospace" font-size="20">20,</text>
    <text x="154" y="264" fill="#34D399" font-family="monospace" font-size="20">"valid":</text>
    <text x="274" y="264" fill="#38BDF8" font-family="monospace" font-size="20">true</text>
    <text x="124" y="300" fill="#94A3B8" font-family="monospace" font-size="20">}</text>
    <rect x="524" y="294" width="150" height="40" rx="8" fill="#10B981"/>
    <text x="550" y="319" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="14" font-weight="700">Valid JSON ✓</text>
  `),

  'how-to-convert-csv-files-into-json': svgWrap(`
    <rect x="64" y="64" width="286" height="322" rx="14" fill="#FFFFFF"/>
    <rect x="64" y="64" width="286" height="52" rx="14" fill="#162D4D"/>
    <text x="90" y="96" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Spreadsheet (.CSV)</text>
    <rect x="88" y="140" width="238" height="38" rx="6" fill="#10B981" fill-opacity="0.16"/>
    <text x="104" y="164" fill="#0F2744" font-family="monospace" font-size="14" font-weight="700">name, role, free</text>
    <rect x="88" y="190" width="238" height="38" rx="6" fill="#F1F5F9"/>
    <text x="104" y="214" fill="#334155" font-family="monospace" font-size="14">Alice, Editor, true</text>
    <rect x="88" y="240" width="238" height="38" rx="6" fill="#F1F5F9"/>
    <text x="104" y="264" fill="#334155" font-family="monospace" font-size="14">Bob, Dev, true</text>
    <path d="M368 225h64" stroke="#10B981" stroke-width="5" stroke-linecap="round"/>
    <path d="M416 211l16 14-16 14" stroke="#10B981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="450" y="64" width="286" height="322" rx="14" fill="#0B192E" stroke="#2D4A73" stroke-width="2"/>
    <text x="476" y="102" fill="#34D399" font-family="system-ui,sans-serif" font-size="16" font-weight="700">JSON Array (.JSON)</text>
    <text x="476" y="148" fill="#94A3B8" font-family="monospace" font-size="14">[</text>
    <text x="494" y="176" fill="#FFFFFF" font-family="monospace" font-size="14">{ "name": "Alice",</text>
    <text x="510" y="204" fill="#34D399" font-family="monospace" font-size="14">"role": "Editor" },</text>
    <text x="494" y="238" fill="#FFFFFF" font-family="monospace" font-size="14">{ "name": "Bob",</text>
    <text x="510" y="266" fill="#34D399" font-family="monospace" font-size="14">"role": "Dev" }</text>
    <text x="476" y="298" fill="#94A3B8" font-family="monospace" font-size="14">]</text>
  `),

  'how-to-write-seo-friendly-meta-descriptions': svgWrap(`
    <rect x="72" y="72" width="656" height="306" rx="18" fill="#FFFFFF"/>
    <text x="108" y="122" fill="#0D9468" font-family="system-ui,sans-serif" font-size="15" font-weight="600">https://nestaihub.com/tools/word-counter</text>
    <text x="108" y="160" fill="#0F2744" font-family="system-ui,sans-serif" font-size="24" font-weight="800">Word Counter — Free Online Text Tool | NestAIHub</text>
    <rect x="108" y="182" width="584" height="86" rx="10" fill="#F8FAFC" stroke="#10B981" stroke-width="2"/>
    <text x="128" y="214" fill="#334155" font-family="system-ui,sans-serif" font-size="16">Count words, characters, sentences, and reading time instantly</text>
    <text x="128" y="242" fill="#334155" font-family="system-ui,sans-serif" font-size="16">in your browser with zero sign-up or server uploads.</text>
    <rect x="108" y="294" width="210" height="36" rx="8" fill="#10B981"/>
    <text x="130" y="317" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="14" font-weight="700">120–155 Chars Optimal</text>
  `),

  'what-is-a-url-slug-and-why-does-it-matter': svgWrap(`
    <rect x="64" y="96" width="672" height="258" rx="18" fill="#FFFFFF"/>
    <rect x="96" y="132" width="608" height="62" rx="12" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
    <text x="120" y="170" fill="#64748B" font-family="monospace" font-size="18">https://nestaihub.com/tools/</text>
    <rect x="430" y="143" width="246" height="40" rx="8" fill="#10B981"/>
    <text x="452" y="169" fill="#FFFFFF" font-family="monospace" font-size="18" font-weight="700">word-counter</text>
    <text x="96" y="246" fill="#0F2744" font-family="system-ui,sans-serif" font-size="18" font-weight="800">Anatomy of a Clean URL Slug</text>
    <text x="96" y="280" fill="#475569" font-family="system-ui,sans-serif" font-size="15">✓ Lowercase letters   ✓ Hyphenated words   ✓ No special symbols</text>
  `),

  'how-to-improve-website-content-quality': svgWrap(`
    <rect x="72" y="56" width="656" height="338" rx="18" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <text x="112" y="106" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="22" font-weight="800">Editorial Content Quality Checklist</text>
    <rect x="112" y="136" width="576" height="50" rx="10" fill="#0B192E"/>
    <circle cx="144" cy="161" r="11" fill="#10B981"/>
    <text x="172" y="167" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="16" font-weight="600">Answers Real Reader Questions Directly</text>
    <rect x="112" y="200" width="576" height="50" rx="10" fill="#0B192E"/>
    <circle cx="144" cy="225" r="11" fill="#10B981"/>
    <text x="172" y="231" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="16" font-weight="600">Clear H1 → H2 → H3 Heading Hierarchy</text>
    <rect x="112" y="264" width="576" height="50" rx="10" fill="#0B192E"/>
    <circle cx="144" cy="289" r="11" fill="#10B981"/>
    <text x="172" y="295" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="16" font-weight="600">Verified Facts &amp; Honest Transparency</text>
    <text x="112" y="356" fill="#34D399" font-family="system-ui,sans-serif" font-size="14" font-weight="700">Clarity &amp; Usefulness Over Artificial Word Count</text>
  `),

  'how-to-use-a-word-counter-effectively': svgWrap(`
    <rect x="64" y="64" width="672" height="322" rx="18" fill="#FFFFFF"/>
    <text x="104" y="112" fill="#0F2744" font-family="system-ui,sans-serif" font-size="22" font-weight="800">Live Writing Metrics Dashboard</text>
    <rect x="104" y="142" width="136" height="112" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="128" y="196" fill="#0D9468" font-family="system-ui,sans-serif" font-size="30" font-weight="800">1,050</text>
    <text x="138" y="226" fill="#64748B" font-family="system-ui,sans-serif" font-size="14">Words</text>
    <rect x="256" y="142" width="136" height="112" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="282" y="196" fill="#0D9468" font-family="system-ui,sans-serif" font-size="30" font-weight="800">5,820</text>
    <text x="286" y="226" fill="#64748B" font-family="system-ui,sans-serif" font-size="14">Characters</text>
    <rect x="408" y="142" width="136" height="112" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <text x="454" y="196" fill="#0D9468" font-family="system-ui,sans-serif" font-size="30" font-weight="800">62</text>
    <text x="440" y="226" fill="#64748B" font-family="system-ui,sans-serif" font-size="14">Sentences</text>
    <rect x="560" y="142" width="136" height="112" rx="12" fill="#0F2744"/>
    <text x="588" y="196" fill="#34D399" font-family="system-ui,sans-serif" font-size="28" font-weight="800">5 min</text>
    <text x="586" y="226" fill="#CBD5E1" font-family="system-ui,sans-serif" font-size="14">Read Time</text>
    <rect x="104" y="280" width="592" height="64" rx="12" fill="#10B981" fill-opacity="0.12"/>
    <text x="128" y="318" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Tip: Track average sentence length (Words ÷ Sentences) to improve readability.</text>
  `),

  'best-free-online-productivity-tools': svgWrap(`
    <rect x="64" y="56" width="672" height="338" rx="18" fill="#162D4D" stroke="#2D4A73" stroke-width="2"/>
    <text x="104" y="102" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="22" font-weight="800">20 Free Browser-Based Tools</text>
    <rect x="104" y="128" width="286" height="106" rx="12" fill="#FFFFFF"/>
    <text x="128" y="164" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">WRITING &amp; TEXT</text>
    <text x="128" y="192" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Word Counter, Cleaner, Case</text>
    <rect x="410" y="128" width="286" height="106" rx="12" fill="#FFFFFF"/>
    <text x="434" y="164" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">SEO &amp; DEVELOPER</text>
    <text x="434" y="192" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">JSON, CSV, Slugs, Base64</text>
    <rect x="104" y="252" width="286" height="106" rx="12" fill="#FFFFFF"/>
    <text x="128" y="288" fill="#0D9468" font-family="system-ui,sans-serif" font-size="14" font-weight="800">IMAGE &amp; QR</text>
    <text x="128" y="316" fill="#0F2744" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Compress, Resize, Convert, QR</text>
    <rect x="410" y="252" width="286" height="106" rx="12" fill="#10B981"/>
    <text x="434" y="288" fill="#06281E" font-family="system-ui,sans-serif" font-size="14" font-weight="800">CALCULATORS &amp; PRIVACY</text>
    <text x="434" y="316" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="15" font-weight="700">100% Local Browser Processing</text>
  `),
};

const diagramBox = (title, steps) => {
  const cols = steps.length;
  const cardW = cols === 3 ? 204 : 296;
  const gap = 24;
  const startX = (800 - (cols * cardW + (cols - 1) * gap)) / 2;
  const cards = steps
    .map((s, idx) => {
      const x = startX + idx * (cardW + gap);
      return `
        <rect x="${x}" y="112" width="${cardW}" height="240" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="${x + 20}" y="136" width="74" height="28" rx="14" fill="#10B981" fill-opacity="0.16"/>
        <text x="${x + 34}" y="155" fill="#0D9468" font-family="system-ui,sans-serif" font-size="12" font-weight="800">${s.tag}</text>
        <text x="${x + 20}" y="198" fill="#0F2744" font-family="system-ui,sans-serif" font-size="17" font-weight="800">${s.heading}</text>
        <text x="${x + 20}" y="230" fill="#475569" font-family="system-ui,sans-serif" font-size="13">${s.line1}</text>
        <text x="${x + 20}" y="252" fill="#475569" font-family="system-ui,sans-serif" font-size="13">${s.line2}</text>
        <rect x="${x + 20}" y="288" width="${cardW - 40}" height="38" rx="8" fill="#0F2744"/>
        <text x="${x + 34}" y="312" fill="#34D399" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${s.footer}</text>
      `;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" fill="none">
    <rect width="800" height="400" rx="14" fill="#F8FAFC"/>
    <rect width="800" height="72" rx="14" fill="#0F2744"/>
    <text x="40" y="44" fill="#FFFFFF" font-family="system-ui,sans-serif" font-size="20" font-weight="800">${title}</text>
    ${cards}
  </svg>`;
};

const diagrams = {
  'how-to-use-ai-tools-for-everyday-productivity': diagramBox('3-Step Everyday AI + Browser Workflow', [
    { tag: 'STEP 1', heading: 'Clean Input', line1: 'Strip extra spaces and', line2: 'blank lines from notes.', footer: 'Use Text Cleaner' },
    { tag: 'STEP 2', heading: 'Focused Prompt', line1: 'Define audience, goal,', line2: 'and output length.', footer: 'Clear Constraints' },
    { tag: 'STEP 3', heading: 'Local Review', line1: 'Fact-check and verify', line2: 'word count locally.', footer: 'Use Word Counter' },
  ]),
  'how-to-write-better-prompts-for-ai-tools': diagramBox('Weak Prompt vs. Structured Prompt', [
    { tag: 'WEAK', heading: 'Vague Request', line1: '"Write a description', line2: 'for a water bottle."', footer: 'Generic Output' },
    { tag: 'STRONG', heading: '4-Part Prompt', line1: 'Role + Task + Context', line2: '+ 90-word limit.', footer: 'Targeted Draft' },
    { tag: 'POLISH', heading: 'Compare Edits', line1: 'Review revisions side', line2: 'by side locally.', footer: 'Text Diff Checker' },
  ]),
  'chatgpt-vs-gemini-features-differences-and-use-cases': diagramBox('Choosing Between ChatGPT and Gemini', [
    { tag: 'CHATGPT', heading: 'Standalone Flow', line1: 'Great for custom rules,', line2: 'drafting, and coding.', footer: 'Flexible Workspace' },
    { tag: 'GEMINI', heading: 'Google Ecosystem', line1: 'Connects with Docs,', line2: 'Gmail, and Search.', footer: 'Workspace Native' },
    { tag: 'BOTH', heading: 'Human Review', line1: 'Verify facts and format', line2: 'final web assets.', footer: 'NestAIHub Tools' },
  ]),
  'best-free-ai-tools-for-students': diagramBox('Free Student Study Workflow', [
    { tag: 'LEARN', heading: 'Concept Clarity', line1: 'Ask for plain-language', line2: 'explanations &amp; quizzes.', footer: 'Active Recall' },
    { tag: 'WRITE', heading: 'Check Limits', line1: 'Track essay word count', line2: 'and clean pasted quotes.', footer: 'Word &amp; Text Tools' },
    { tag: 'TRACK', heading: 'Plan Scores', line1: 'Calculate exam results', line2: 'and speech timing.', footer: 'Marks &amp; Time Tools' },
  ]),
  'how-to-use-ai-responsibly-for-learning': diagramBox('Ethical AI Learning Guardrails', [
    { tag: 'POLICY', heading: 'Check Syllabus', line1: 'Confirm allowed AI', line2: 'use per assignment.', footer: 'Stay Compliant' },
    { tag: 'ETHICS', heading: 'Own Your Draft', line1: 'Use AI for feedback,', line2: 'never copy-paste work.', footer: 'Real Mastery' },
    { tag: 'VERIFY', heading: 'Check Citations', line1: 'Always open and read', line2: 'primary sources.', footer: 'Zero Fake Cites' },
  ]),
  'free-ai-tools-for-small-businesses': diagramBox('Small Business Zero-Cost Operations', [
    { tag: 'CLIENTS', heading: 'Clear Replies', line1: 'Build reviewed email', line2: 'response templates.', footer: 'Consistent Tone' },
    { tag: 'LOCAL', heading: 'QR &amp; Images', line1: 'Create static QR codes', line2: 'and compress photos.', footer: 'No Subscriptions' },
    { tag: 'DATA', heading: 'Safe Cleanup', line1: 'Convert CSVs &amp; compute', line2: 'margins in-browser.', footer: 'Private Processing' },
  ]),
  'canva-ai-features-and-practical-uses': diagramBox('Canva Design to Fast Web Asset', [
    { tag: 'DESIGN', heading: 'Draft Layout', line1: 'Start with templates or', line2: 'Magic Design layouts.', footer: 'Customize Brand' },
    { tag: 'CONVERT', heading: 'Switch to WebP', line1: 'Export and convert PNG', line2: 'into modern WebP.', footer: 'Format Converter' },
    { tag: 'OPTIMIZE', heading: 'Resize &amp; Shrink', line1: 'Match display width and', line2: 'compress locally.', footer: 'Image Compressor' },
  ]),
  'how-to-compress-images-without-losing-too-much-quality': diagramBox('3-Step Image Compression Pipeline', [
    { tag: 'STEP 1', heading: 'Resize First', line1: 'Scale 4000px photos to', line2: 'exact display width.', footer: 'Image Resizer' },
    { tag: 'STEP 2', heading: 'Pick WebP/JPEG', line1: 'Use WebP for smallest', line2: 'web photo file sizes.', footer: 'Format Converter' },
    { tag: 'STEP 3', heading: '70–85% Quality', line1: 'Compare before/after', line2: 'size and clarity.', footer: 'Image Compressor' },
  ]),
  'what-is-a-json-formatter-and-how-does-it-work': diagramBox('Common JSON Syntax Rules', [
    { tag: 'RULE 1', heading: 'Double Quotes', line1: 'Keys and strings must', line2: 'use "double quotes".', footer: 'No Single Quotes' },
    { tag: 'RULE 2', heading: 'No Trailing Comma', line1: 'Remove commas after', line2: 'the final list item.', footer: 'Strict JSON.parse' },
    { tag: 'RULE 3', heading: 'No Comments', line1: 'Standard JSON forbids', line2: '// or /* */ comments.', footer: 'Format &amp; Validate' },
  ]),
  'how-to-convert-csv-files-into-json': diagramBox('CSV to JSON Conversion Steps', [
    { tag: 'PREPARE', heading: 'Clean Headers', line1: 'Ensure row 1 has clear', line2: 'unique column names.', footer: 'Deduplicate Rows' },
    { tag: 'CONVERT', heading: 'Parse Locally', line1: 'Paste CSV or upload', line2: '.csv in your browser.', footer: 'CSV to JSON Tool' },
    { tag: 'VERIFY', heading: 'Validate Output', line1: 'Check syntax or minify', line2: 'before deploying.', footer: 'JSON Formatter' },
  ]),
  'how-to-write-seo-friendly-meta-descriptions': diagramBox('Meta Description Best Practices', [
    { tag: 'LENGTH', heading: '120–155 Chars', line1: 'Avoid truncation on', line2: 'desktop and mobile.', footer: 'Meta Checker Tool' },
    { tag: 'CLARITY', heading: 'Match Page Content', line1: 'Summarize the real', line2: 'answer honestly.', footer: 'No Clickbait' },
    { tag: 'URL', heading: 'Pair Clean Slugs', line1: 'Combine snippets with', line2: 'readable page URLs.', footer: 'Slug Generator' },
  ]),
  'what-is-a-url-slug-and-why-does-it-matter': diagramBox('Messy URL vs. Clean SEO Slug', [
    { tag: 'AVOID', heading: 'Messy Parameters', line1: '/page?id=482&amp;cat=12', line2: 'Hard to read &amp; share.', footer: 'Low Clarity' },
    { tag: 'USE', heading: 'Clean Hyphens', line1: '/tools/word-counter', line2: 'Lowercase, readable.', footer: 'Slug Generator' },
  ]),
  'how-to-improve-website-content-quality': diagramBox('Pillars of High-Quality Content', [
    { tag: 'STRUCTURE', heading: 'Logical Headings', line1: 'One H1, clear H2/H3', line2: 'and short paragraphs.', footer: 'Easy to Scan' },
    { tag: 'TRUST', heading: 'Verified Facts', line1: 'Zero fake stats or', line2: 'untested claims.', footer: 'Reader Trust' },
    { tag: 'EDITING', heading: 'Local Polish', line1: 'Check pacing, diffs,', line2: 'and reading time.', footer: 'NestAIHub Tools' },
  ]),
  'how-to-use-a-word-counter-effectively': diagramBox('Beyond Total Word Count', [
    { tag: 'PACING', heading: 'Sentence Length', line1: 'Divide words by total', line2: 'sentences for clarity.', footer: 'Aim ~15–20 Words' },
    { tag: 'MOBILE', heading: 'Paragraph Breaks', line1: 'Keep paragraphs short', line2: 'for phone readers.', footer: '2–4 Sentences' },
    { tag: 'TIMING', heading: 'Reading Duration', line1: 'Estimate silent read or', line2: '130 WPM speech time.', footer: 'Reading Time Tool' },
  ]),
  'best-free-online-productivity-tools': diagramBox('Why Local Browser Tools Win', [
    { tag: 'PRIVACY', heading: 'Zero Uploads', line1: 'Files and text stay', line2: 'inside your browser.', footer: 'On-Device Only' },
    { tag: 'SPEED', heading: 'Instant Results', line1: 'No server queue or', line2: 'account login walls.', footer: 'Zero Latency' },
    { tag: 'COST', heading: '100% Free', line1: 'No subscriptions or', line2: 'paid API limits.', footer: 'Always Accessible' },
  ]),
};

for (const [slug, content] of Object.entries(featured)) {
  fs.writeFileSync(path.join(featuredDir, `${slug}.svg`), content, 'utf8');
}
for (const [slug, content] of Object.entries(diagrams)) {
  fs.writeFileSync(path.join(diagramDir, `${slug}-diagram.svg`), content, 'utf8');
}

console.log(`Generated ${Object.keys(featured).length} featured images and ${Object.keys(diagrams).length} in-article diagrams.`);
