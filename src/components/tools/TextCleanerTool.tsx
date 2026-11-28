import { useState } from 'react';
import { copyText } from './toolHelpers';

export default function TextCleanerTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [trimLines, setTrimLines] = useState(true);
  const [extraSpaces, setExtraSpaces] = useState(true);
  const [blankLines, setBlankLines] = useState(true);
  const [stripSymbols, setStripSymbols] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleClean = () => {
    let lines = input.replace(/\r\n/g, '\n').split('\n');
    if (trimLines) {
      lines = lines.map((line) => line.trim());
    }
    if (extraSpaces) {
      lines = lines.map((line) => line.replace(/[ \t]{2,}/g, ' '));
    }
    if (blankLines) {
      lines = lines.filter((line) => line.trim().length > 0);
    }
    let result = lines.join('\n');
    if (stripSymbols) {
      result = result.replace(/[^a-zA-Z0-9\s.,!?;:'"()-]/g, '');
    }
    setOutput(result);
  };

  const handleCopy = async () => {
    if (await copyText(output)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
  };

  return (
    <div className="tool-workspace">
      <label htmlFor="tc-input" className="label">Raw text</label>
      <textarea
        id="tc-input"
        className="textarea"
        placeholder="Paste messy text with extra spaces or blank lines..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="tool-controls" style={{ gap: '1rem' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} />
          Trim line edges
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={extraSpaces} onChange={(e) => setExtraSpaces(e.target.checked)} />
          Remove extra spaces
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={blankLines} onChange={(e) => setBlankLines(e.target.checked)} />
          Remove blank lines
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={stripSymbols} onChange={(e) => setStripSymbols(e.target.checked)} />
          Strip unusual symbols
        </label>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleClean} disabled={!input}>
          Clean Text
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset} disabled={!input && !output}>
          Reset
        </button>
      </div>

      {output !== '' && (
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="tc-output" className="label">Cleaned output</label>
          <textarea id="tc-output" className="textarea" readOnly value={output} />
          <div className="tool-controls">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy Cleaned Text'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
