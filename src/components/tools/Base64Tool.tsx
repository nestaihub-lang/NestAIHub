import { useState } from 'react';
import { copyText } from './toolHelpers';

function encodeUtf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64ToUtf8(b64: string): string {
  const cleaned = b64.trim().replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export default function Base64Tool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleRun = () => {
    setError('');
    if (!input) {
      setError('Please enter text to process.');
      setOutput('');
      return;
    }
    try {
      const result = mode === 'encode' ? encodeUtf8ToBase64(input) : decodeBase64ToUtf8(input);
      setOutput(result);
    } catch {
      setOutput('');
      setError('Invalid Base64 input. Check for missing padding or unsupported characters.');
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
      <div className="tool-controls" style={{ marginTop: 0 }}>
        <button
          type="button"
          className={`btn ${mode === 'encode' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            setMode('encode');
            setError('');
          }}
        >
          Encode to Base64
        </button>
        <button
          type="button"
          className={`btn ${mode === 'decode' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            setMode('decode');
            setError('');
          }}
        >
          Decode from Base64
        </button>
      </div>

      <label htmlFor="b64-input" className="label">
        {mode === 'encode' ? 'Plain Text Input' : 'Base64 Input'}
      </label>
      <textarea
        id="b64-input"
        className="textarea"
        style={{ fontFamily: 'var(--font-mono)' }}
        placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Paste Base64 string to decode...'}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleRun}>
          {mode === 'encode' ? 'Encode' : 'Decode'}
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

      {output && (
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="b64-output" className="label">
            {mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}
          </label>
          <textarea
            id="b64-output"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)' }}
            readOnly
            value={output}
          />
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
