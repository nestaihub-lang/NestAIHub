import { useState, useRef } from 'react';
import { downloadBlob, formatBytes } from './toolHelpers';

export default function ImageCompressorTool() {
  const [fileName, setFileName] = useState('');
  const [origSize, setOrigSize] = useState(0);
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState<'image/webp' | 'image/jpeg'>('image/webp');
  const [resultUrl, setResultUrl] = useState('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState('');
  const imgRef = useRef<HTMLImageElement | null>(null);

  const compressImage = (img: HTMLImageElement, q: number, fmt: 'image/webp' | 'image/jpeg') => {
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (fmt === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError('Compression failed in this browser.');
          return;
        }
        setResultBlob(blob);
        setResultUrl(URL.createObjectURL(blob));
      },
      fmt,
      q / 100
    );
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }
    setError('');
    setFileName(file.name.replace(/\.[^.]+$/, ''));
    setOrigSize(file.size);

    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      compressImage(img, quality, format);
    };
    img.onerror = () => setError('Failed to load image.');
    img.src = URL.createObjectURL(file);
  };

  const savings =
    origSize > 0 && resultBlob ? Math.round(((origSize - resultBlob.size) / origSize) * 100) : 0;
  const ext = format === 'image/jpeg' ? 'jpg' : 'webp';

  return (
    <div className="tool-workspace">
      <label htmlFor="comp-file" className="label">Upload Image to Compress</label>
      <input id="comp-file" type="file" accept="image/*" className="input" onChange={handleFile} />

      <div className="grid grid-2" style={{ marginTop: '1rem' }}>
        <div>
          <label htmlFor="comp-quality" className="label">Compression Quality: {quality}%</label>
          <input
            id="comp-quality"
            type="range"
            min={10}
            max={95}
            value={quality}
            onChange={(e) => {
              const q = Number(e.target.value);
              setQuality(q);
              if (imgRef.current) compressImage(imgRef.current, q, format);
            }}
            style={{ width: '100%', marginTop: '0.6rem' }}
          />
        </div>
        <div>
          <label htmlFor="comp-fmt" className="label">Output Format</label>
          <select
            id="comp-fmt"
            className="select"
            value={format}
            onChange={(e) => {
              const fmt = e.target.value as 'image/webp' | 'image/jpeg';
              setFormat(fmt);
              if (imgRef.current) compressImage(imgRef.current, quality, fmt);
            }}
          >
            <option value="image/webp">WebP (Smallest Size)</option>
            <option value="image/jpeg">JPEG</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {resultBlob && (
        <div style={{ marginTop: '1rem' }}>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-value">{formatBytes(origSize)}</span>
              <span className="stat-label">Original Size</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{formatBytes(resultBlob.size)}</span>
              <span className="stat-label">Compressed Size</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{savings >= 0 ? `${savings}%` : `+${Math.abs(savings)}%`}</span>
              <span className="stat-label">{savings >= 0 ? 'Saved' : 'Size Change'}</span>
            </div>
          </div>

          {resultUrl && (
            <div style={{ marginTop: '1rem' }}>
              <img
                src={resultUrl}
                alt="Compressed preview"
                style={{ maxHeight: '300px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
              />
            </div>
          )}

          <div className="tool-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => downloadBlob(resultBlob, `${fileName || 'image'}-compressed.${ext}`)}
            >
              Download Compressed Image
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFileName('');
                setOrigSize(0);
                setResultBlob(null);
                setResultUrl('');
                imgRef.current = null;
              }}
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
