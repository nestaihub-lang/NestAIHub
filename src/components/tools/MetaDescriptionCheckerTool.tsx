import { useState } from 'react';
import { copyText } from './toolHelpers';

export default function MetaDescriptionCheckerTool() {
  const [title, setTitle] = useState('NestAIHub — Free Online Tools for Smarter Work');
  const [url, setUrl] = useState('https://nestaihub.com/tools');
  const [description, setDescription] = useState(
    'Discover 20 free browser-based online tools for writing, SEO, images, and calculations at NestAIHub.'
  );
  const [copied, setCopied] = useState(false);

  const descLen = description.length;
  const titleLen = title.length;

  let guidance = { text: 'Good length (120–160 characters recommended).', cls: 'alert-success' };
  if (descLen === 0) {
    guidance = { text: 'Enter a meta description to check its length.', cls: 'alert-warning' };
  } else if (descLen < 110) {
    guidance = { text: `Short (${descLen} chars). Consider adding helpful context up to 120–155 characters.`, cls: 'alert-warning' };
  } else if (descLen > 160) {
    guidance = { text: `Too long (${descLen} chars). Search engines may truncate after ~155–160 characters.`, cls: 'alert-error' };
  }

  const handleCopy = async () => {
    if (await copyText(description)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <div style={{ display: 'grid', gap: '1rem' }}>
        <div>
          <label htmlFor="meta-title" className="label">
            SEO Title ({titleLen} / 60 chars recommended)
          </label>
          <input
            id="meta-title"
            type="text"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="meta-url" className="label">Page URL</label>
          <input
            id="meta-url"
            type="text"
            className="input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="meta-desc" className="label">
            Meta Description ({descLen} characters)
          </label>
          <textarea
            id="meta-desc"
            className="textarea"
            style={{ minHeight: '110px' }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <div className={`alert ${guidance.cls}`} role="status">{guidance.text}</div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleCopy} disabled={!description}>
          {copied ? 'Copied!' : 'Copy Meta Description'}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setTitle('');
            setUrl('');
            setDescription('');
          }}
        >
          Reset
        </button>
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          padding: '1.15rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-secondary)',
        }}
      >
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
          Search Snippet Preview
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--accent)', wordBreak: 'break-all' }}>
          {url || 'https://nestaihub.com/example-page'}
        </div>
        <div style={{ fontSize: '1.18rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.2rem 0' }}>
          {(title || 'Example Page Title').slice(0, 65)}
          {title.length > 65 ? '...' : ''}
        </div>
        <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
          {(description || 'Your meta description preview will appear here.').slice(0, 160)}
          {description.length > 160 ? '...' : ''}
        </div>
      </div>
    </div>
  );
}
