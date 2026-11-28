import { useState } from 'react';
import { copyText } from './toolHelpers';

export default function DuplicateLineRemoverTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [trimBeforeCheck, setTrimBeforeCheck] = useState(true);
  const [counts, setCounts] = useState<{ total: number; unique: number; removed: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleDeduplicate = () => {
    const lines = input.replace(/\r\n/g, '\n').split('\n');
    const seen = new Set<string>();
    const uniqueLines: string[] = [];

    for (const raw of lines) {
      const normalized = trimBeforeCheck ? raw.trim() : raw;
      const key = caseSensitive ? normalized : normalized.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueLines.push(raw);
      }
    }

    setOutput(uniqueLines.join('\n'));
    setCounts({
      total: lines.length,
      unique: uniqueLines.length,
      removed: lines.length - uniqueLines.length,
    });
  };

  const handleCopy = async () => {
    if (await copyText(output)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="dlr-input" className="label">Input lines (one item per line)</label>
      <textarea
        id="dlr-input"
        className="textarea"
        placeholder="Paste lines to deduplicate..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="tool-controls" style={{ gap: '1rem' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} />
          Case-sensitive
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={trimBeforeCheck} onChange={(e) => setTrimBeforeCheck(e.target.checked)} />
          Ignore leading/trailing spaces
        </label>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleDeduplicate} disabled={!input}>
          Remove Duplicates
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setInput('');
            setOutput('');
            setCounts(null);
          }}
          disabled={!input && !output}
        >
          Reset
        </button>
      </div>

      {counts && (
        <div className="stats-grid" aria-live="polite">
          <div className="stat-box">
            <span className="stat-value">{counts.total}</span>
            <span className="stat-label">Original Lines</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{counts.unique}</span>
            <span className="stat-label">Unique Lines</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{counts.removed}</span>
            <span className="stat-label">Duplicates Removed</span>
          </div>
        </div>
      )}

      {output !== '' && (
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="dlr-output" className="label">Unique lines (original order preserved)</label>
          <textarea id="dlr-output" className="textarea" readOnly value={output} />
          <div className="tool-controls">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy Output'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
