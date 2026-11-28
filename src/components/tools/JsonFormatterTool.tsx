import { useState } from 'react';
import { copyText, downloadTextFile } from './toolHelpers';

export default function JsonFormatterTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'minify'>('2');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFormat = (mode: '2' | '4' | 'minify' = indent) => {
    setError('');
    if (!input.trim()) {
      setError('Please enter JSON text to format or validate.');
      setOutput('');
      return;
    }
    try {
      const parsed = JSON.parse(input);
      const formatted =
        mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, Number(mode));
      setOutput(formatted);
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? `Invalid JSON: ${err.message}` : 'Invalid JSON syntax.');
    }
  };

  const handleCopy = async () => {
    if (await copyText(output)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="json-input" className="label">Input JSON</label>
      <textarea
        id="json-input"
        className="textarea"
        style={{ fontFamily: 'var(--font-mono)' }}
        placeholder='{"name": "NestAIHub", "tools": 20, "free": true}'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="tool-controls">
        <select
          aria-label="Indentation"
          className="select"
          style={{ width: 'auto' }}
          value={indent}
          onChange={(e) => setIndent(e.target.value as '2' | '4' | 'minify')}
        >
          <option value="2">2 Spaces</option>
          <option value="4">4 Spaces</option>
          <option value="minify">Minify</option>
        </select>
        <button type="button" className="btn btn-primary" onClick={() => handleFormat()}>
          Format &amp; Validate
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setInput('');
            setOutput('');
            setError('');
          }}
          disabled={!input && !output && !error}
        >
          Reset
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {output && !error && (
        <div style={{ marginTop: '1rem' }}>
          <div className="alert alert-success">Valid JSON! Formatted successfully.</div>
          <label htmlFor="json-output" className="label">Formatted JSON</label>
          <textarea
            id="json-output"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)' }}
            readOnly
            value={output}
          />
          <div className="tool-controls">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => downloadTextFile(output, 'formatted.json', 'application/json')}
            >
              Download .json
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
