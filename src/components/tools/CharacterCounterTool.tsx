import { useState, useMemo } from 'react';
import { copyText } from './toolHelpers';

export default function CharacterCounterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const withSpaces = text.length;
    const withoutSpaces = text.replace(/\s/g, '').length;
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    return { withSpaces, withoutSpaces, words, lines };
  }, [text]);

  const handleCopy = async () => {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="cc-input" className="label">Enter or paste text to count characters</label>
      <textarea
        id="cc-input"
        className="textarea"
        placeholder="Type or paste a headline, bio, SMS, or meta tag..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleCopy} disabled={!text}>
          {copied ? 'Copied!' : 'Copy Text'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setText('')} disabled={!text}>
          Reset
        </button>
      </div>

      <div className="stats-grid" aria-live="polite">
        <div className="stat-box">
          <span className="stat-value">{stats.withSpaces}</span>
          <span className="stat-label">With Spaces</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.withoutSpaces}</span>
          <span className="stat-label">Without Spaces</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.words}</span>
          <span className="stat-label">Words</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.lines}</span>
          <span className="stat-label">Lines</span>
        </div>
      </div>
    </div>
  );
}
