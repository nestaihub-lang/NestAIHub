import { useState, useMemo } from 'react';
import { copyText } from './toolHelpers';

export default function UrlSlugGeneratorTool() {
  const [title, setTitle] = useState('');
  const [separator, setSeparator] = useState<'-' | '_'>('-');
  const [copied, setCopied] = useState(false);

  const slug = useMemo(() => {
    if (!title.trim()) return '';
    return title
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s_-]/g, ' ')
      .trim()
      .replace(/[\s_-]+/g, separator)
      .replace(new RegExp(`^${separator}+|${separator}+$`, 'g'), '');
  }, [title, separator]);

  const handleCopy = async () => {
    if (await copyText(slug)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="slug-input" className="label">Page Title or Phrase</label>
      <input
        id="slug-input"
        type="text"
        className="input"
        placeholder="e.g., 10 Best Free AI Tools for Students (2026)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="tool-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          Separator:
          <select
            className="select"
            style={{ width: 'auto' }}
            value={separator}
            onChange={(e) => setSeparator(e.target.value as '-' | '_')}
          >
            <option value="-">Hyphen (-) — Recommended</option>
            <option value="_">Underscore (_)</option>
          </select>
        </label>
      </div>

      <label htmlFor="slug-output" className="label">Generated URL Slug</label>
      <input
        id="slug-output"
        type="text"
        className="input"
        style={{ fontFamily: 'var(--font-mono)' }}
        readOnly
        value={slug}
        placeholder="your-seo-friendly-slug"
      />

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleCopy} disabled={!slug}>
          {copied ? 'Copied!' : 'Copy Slug'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setTitle('')} disabled={!title}>
          Reset
        </button>
      </div>
    </div>
  );
}
