import { useState } from 'react';
import { copyText } from './toolHelpers';

export default function CaseConverterTool() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const transform = (mode: 'upper' | 'lower' | 'title' | 'sentence' | 'toggle') => {
    if (!text) return;
    let next = text;
    if (mode === 'upper') {
      next = text.toUpperCase();
    } else if (mode === 'lower') {
      next = text.toLowerCase();
    } else if (mode === 'title') {
      next = text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    } else if (mode === 'sentence') {
      next = text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    } else if (mode === 'toggle') {
      next = Array.from(text)
        .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
        .join('');
    }
    setText(next);
  };

  const handleCopy = async () => {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="case-input" className="label">Text to convert</label>
      <textarea
        id="case-input"
        className="textarea"
        placeholder="Paste or type text here, then select a case mode..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="tool-controls">
        <button type="button" className="btn btn-secondary" onClick={() => transform('upper')} disabled={!text}>
          UPPERCASE
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => transform('lower')} disabled={!text}>
          lowercase
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => transform('title')} disabled={!text}>
          Title Case
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => transform('sentence')} disabled={!text}>
          Sentence case
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => transform('toggle')} disabled={!text}>
          tOGGLE cASE
        </button>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleCopy} disabled={!text}>
          {copied ? 'Copied!' : 'Copy Result'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setText('')} disabled={!text}>
          Reset
        </button>
      </div>
    </div>
  );
}
