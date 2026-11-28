import { useState, useEffect } from 'react';
import QRCode from 'qrcode';

export default function QrCodeGeneratorTool() {
  const [text, setText] = useState('https://nestaihub.com');
  const [size, setSize] = useState(280);
  const [dataUrl, setDataUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (!text.trim()) {
      setDataUrl('');
      setError('');
      return;
    }
    QRCode.toDataURL(text, {
      width: size,
      margin: 2,
      color: {
        dark: '#0f2744',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) {
          setDataUrl(url);
          setError('');
        }
      })
      .catch(() => {
        if (active) {
          setError('Text is too long to encode into a standard QR code.');
          setDataUrl('');
        }
      });
    return () => {
      active = false;
    };
  }, [text, size]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'nestaihub-qrcode.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="tool-workspace">
      <div className="grid grid-2">
        <div>
          <label htmlFor="qr-text" className="label">URL or Text</label>
          <textarea
            id="qr-text"
            className="textarea"
            style={{ minHeight: '120px' }}
            placeholder="https://nestaihub.com or any short text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div style={{ marginTop: '0.85rem' }}>
            <label htmlFor="qr-size" className="label">Size: {size} &times; {size} px</label>
            <input
              id="qr-size"
              type="range"
              min={160}
              max={512}
              step={20}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div className="tool-controls">
            <button type="button" className="btn btn-primary" onClick={handleDownload} disabled={!dataUrl}>
              Download PNG
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setText('')} disabled={!text}>
              Reset
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            minHeight: '240px',
          }}
        >
          {error && <div className="alert alert-error">{error}</div>}
          {dataUrl ? (
            <img
              src={dataUrl}
              alt="Generated QR code"
              style={{
                width: '220px',
                height: '220px',
                borderRadius: 'var(--radius-sm)',
                background: '#ffffff',
                padding: '0.5rem',
              }}
            />
          ) : (
            !error && <p style={{ color: 'var(--text-muted)' }}>Enter text or a URL to preview your QR code.</p>
          )}
        </div>
      </div>
    </div>
  );
}
