import { useState, useRef } from 'react';
import { downloadBlob, formatBytes } from './toolHelpers';

export default function ImageFormatConverterTool() {
  const [fileName, setFileName] = useState('');
  const [origSize, setOrigSize] = useState(0);
  const [targetFormat, setTargetFormat] = useState<'image/webp' | 'image/png' | 'image/jpeg'>('image/webp');
  const [quality, setQuality] = useState(90);
  const [resultUrl, setResultUrl] = useState('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState('');
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Unsupported file. Please select a PNG, JPEG, WebP, GIF, or BMP image.');
      return;
    }
    setError('');
    setResultUrl('');
    setResultBlob(null);
    setFileName(file.name.replace(/\.[^.]+$/, ''));
    setOrigSize(file.size);

    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
    };
    img.onerror = () => setError('Could not decode this image in your browser.');
    img.src = URL.createObjectURL(file);
  };

  const handleConvert = () => {
    if (!imgRef.current) {
      setError('Please upload an image first.');
      return;
    }
    setError('');
    const canvas = document.createElement('canvas');
    canvas.width = imgRef.current.naturalWidth;
    canvas.height = imgRef.current.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (targetFormat === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(imgRef.current, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError('Conversion failed. Your browser may not support this output format.');
          return;
        }
        setResultBlob(blob);
        setResultUrl(URL.createObjectURL(blob));
      },
      targetFormat,
      quality / 100
    );
  };

  const ext = targetFormat === 'image/png' ? 'png' : targetFormat === 'image/jpeg' ? 'jpg' : 'webp';

  return (
    <div className="tool-workspace">
      <label htmlFor="conv-file" className="label">Select Image to Convert</label>
      <input id="conv-file" type="file" accept="image/*" className="input" onChange={handleFile} />

      <div className="grid grid-2" style={{ marginTop: '1rem' }}>
        <div>
          <label htmlFor="conv-format" className="label">Target Format</label>
          <select
            id="conv-format"
            className="select"
            value={targetFormat}
            onChange={(e) => setTargetFormat(e.target.value as 'image/webp' | 'image/png' | 'image/jpeg')}
          >
            <option value="image/webp">WebP (Recommended for Web)</option>
            <option value="image/png">PNG (Lossless &amp; Transparent)</option>
            <option value="image/jpeg">JPEG (Universal Photos)</option>
          </select>
        </div>

        <div>
          <label htmlFor="conv-quality" className="label">
            Quality: {quality}% {targetFormat === 'image/png' ? '(PNG is lossless)' : ''}
          </label>
          <input
            id="conv-quality"
            type="range"
            min={10}
            max={100}
            value={quality}
            disabled={targetFormat === 'image/png'}
            onChange={(e) => setQuality(Number(e.target.value))}
            style={{ width: '100%', marginTop: '0.6rem' }}
          />
        </div>
      </div>

      {targetFormat === 'image/jpeg' && (
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          Note: JPEG does not support transparency; transparent areas will be filled with white.
        </p>
      )}

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleConvert} disabled={!fileName}>
          Convert Image
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setFileName('');
            setResultUrl('');
            setResultBlob(null);
            setError('');
            imgRef.current = null;
          }}
        >
          Reset
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {resultUrl && resultBlob && (
        <div style={{ marginTop: '1rem' }}>
          <div className="alert alert-success">
            Converted to {ext.toUpperCase()} — Original: {formatBytes(origSize)} | New: {formatBytes(resultBlob.size)}
          </div>
          <img
            src={resultUrl}
            alt="Converted image preview"
            style={{ maxHeight: '300px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
          />
          <div className="tool-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => downloadBlob(resultBlob, `${fileName || 'converted'}.${ext}`)}
            >
              Download .{ext}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
