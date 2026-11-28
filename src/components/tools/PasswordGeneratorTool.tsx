import { useState } from 'react';
import { copyText } from './toolHelpers';

function secureRandomInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let val = 0;
  do {
    window.crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

export default function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    let pool = '';
    if (upper) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) pool += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) pool += '0123456789';
    if (symbols) pool += '!@#$%^&*()-_=+[]{}|;:,.<>?';

    if (!pool) {
      setError('Select at least one character type.');
      setPassword('');
      return;
    }
    setError('');
    let out = '';
    for (let i = 0; i < length; i++) {
      out += pool[secureRandomInt(pool.length)];
    }
    setPassword(out);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (await copyText(password)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="pw-len" className="label">Password Length: {length} characters</label>
        <input
          id="pw-len"
          type="range"
          min={8}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div className="tool-controls" style={{ gap: '1rem' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
          Uppercase (A-Z)
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} />
          Lowercase (a-z)
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} />
          Numbers (0-9)
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} />
          Symbols (!@#$)
        </label>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={generate}>
          Generate Password
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setPassword('');
            setError('');
          }}
          disabled={!password && !error}
        >
          Reset
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {password && (
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="pw-output" className="label">Generated Password</label>
          <input
            id="pw-output"
            type="text"
            className="input"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 700 }}
            readOnly
            value={password}
          />
          <div className="tool-controls">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy Password'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
