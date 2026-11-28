import { useState, useMemo } from 'react';
import { copyText } from './toolHelpers';

export default function WordCounterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
    const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;
    return { words, charsWithSpaces, charsWithoutSpaces, sentences, paragraphs, readingMinutes };
  }, [text]);

  const handleCopy = async () => {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="wc-input" className="label">Enter or paste your text</label>
      <textarea
        id="wc-input"
        className="textarea"
        placeholder="Start typing or paste your article, essay, or notes here..."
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
          <span className="stat-value">{stats.words}</span>
          <span className="stat-label">Words</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.charsWithSpaces}</span>
          <span className="stat-label">Characters</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.charsWithoutSpaces}</span>
          <span className="stat-label">No Spaces</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.sentences}</span>
          <span className="stat-label">Sentences</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.paragraphs}</span>
          <span className="stat-label">Paragraphs</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{stats.readingMinutes} min</span>
          <span className="stat-label">Reading Time</span>
        </div>
      </div>
    </div>
  );
}
