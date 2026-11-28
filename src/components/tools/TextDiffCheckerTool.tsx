import { useState } from 'react';

interface DiffLine {
  type: 'same' | 'add' | 'remove';
  text: string;
}

function computeLineDiff(aLines: string[], bLines: string[]): DiffLine[] {
  const m = aLines.length;
  const n = bLines.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (aLines[i] === bLines[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (aLines[i] === bLines[j]) {
      out.push({ type: 'same', text: aLines[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: 'remove', text: aLines[i] });
      i++;
    } else {
      out.push({ type: 'add', text: bLines[j] });
      j++;
    }
  }
  while (i < m) {
    out.push({ type: 'remove', text: aLines[i++] });
  }
  while (j < n) {
    out.push({ type: 'add', text: bLines[j++] });
  }
  return out;
}

export default function TextDiffCheckerTool() {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [ignoreSpace, setIgnoreSpace] = useState(false);
  const [diff, setDiff] = useState<DiffLine[] | null>(null);

  const handleCompare = () => {
    const prep = (txt: string) =>
      txt
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((l) => (ignoreSpace ? l.trim() : l));
    setDiff(computeLineDiff(prep(left), prep(right)));
  };

  const added = diff ? diff.filter((d) => d.type === 'add').length : 0;
  const removed = diff ? diff.filter((d) => d.type === 'remove').length : 0;
  const unchanged = diff ? diff.filter((d) => d.type === 'same').length : 0;

  return (
    <div className="tool-workspace">
      <div className="grid grid-2">
        <div>
          <label htmlFor="diff-left" className="label">Original Text</label>
          <textarea
            id="diff-left"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)' }}
            placeholder="Paste original text..."
            value={left}
            onChange={(e) => setLeft(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="diff-right" className="label">Modified Text</label>
          <textarea
            id="diff-right"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)' }}
            placeholder="Paste modified text..."
            value={right}
            onChange={(e) => setRight(e.target.value)}
          />
        </div>
      </div>

      <div className="tool-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={ignoreSpace} onChange={(e) => setIgnoreSpace(e.target.checked)} />
          Ignore leading/trailing spaces
        </label>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleCompare} disabled={!left && !right}>
          Compare Texts
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setLeft('');
            setRight('');
            setDiff(null);
          }}
          disabled={!left && !right && !diff}
        >
          Reset
        </button>
      </div>

      {diff && (
        <div style={{ marginTop: '1rem' }}>
          <div className="stats-grid" style={{ marginBottom: '1rem' }}>
            <div className="stat-box">
              <span className="stat-value">+{added}</span>
              <span className="stat-label">Added Lines</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">-{removed}</span>
              <span className="stat-label">Removed Lines</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{unchanged}</span>
              <span className="stat-label">Unchanged</span>
            </div>
          </div>

          <div
            style={{
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
            }}
          >
            {diff.map((line, idx) => {
              const bg =
                line.type === 'add'
                  ? 'var(--accent-soft)'
                  : line.type === 'remove'
                  ? 'var(--danger-soft)'
                  : 'transparent';
              const prefix = line.type === 'add' ? '+ ' : line.type === 'remove' ? '- ' : '  ';
              const color =
                line.type === 'add'
                  ? 'var(--accent)'
                  : line.type === 'remove'
                  ? 'var(--danger)'
                  : 'var(--text-secondary)';
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: bg,
                    color,
                    padding: '0.28rem 0.75rem',
                    whiteSpace: 'pre-wrap',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  {prefix}
                  {line.text || ' '}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
