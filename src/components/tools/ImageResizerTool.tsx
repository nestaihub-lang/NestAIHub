import { useState, useRef } from 'react';
import { downloadBlob, formatBytes } from './toolHelpers';

export default function ImageResizerTool() {
  const [srcUrl, setSrcUrl] = useState('');
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [resultUrl, setResultUrl] = useState('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState('');
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }
    setError('');
    setResultUrl('');
    setResultBlob(null);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setOrigDims({ w: img.naturalWidth, h: img.naturalHeight });
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      setSrcUrl(url);
    };
    img.onerror = () => setError('Could not load this image in your browser.');
    img.src = url;
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    if (lockRatio && origDims && val > 0) {
      setHeight(Math.max(1, Math.round((val / origDims.w) * origDims.h)));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    if (lockRatio && origDims && val > 0) {
      setWidth(Math.max(1, Math.round((val / origDims.h) * origDims.w)));
    }
  };

  const handleResize = () => {
    if (!imgRef.current) return;
    if (width < 1 || height < 1 || width > 8000 || height > 8000) {
      setError('Please enter dimensions between 1 and 8000 pixels.');
      return;
    }
    setError('');
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(imgRef.current, 0, 0, width, height);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError('Failed to generate resized image.');
          return;
        }
        setResultBlob(blob);
        setResultUrl(URL.createObjectURL(blob));
      },
      format,
      0.92
    );
  };

  const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp';

  return (
    <div className="tool-workspace">
      <label htmlFor="resizer-file" className="label">Upload Image</label>
      <input id="resizer-file" type="file" accept="image/*" className="input" onChange={handleFile} />

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {origDims && (
        <div style={{ marginTop: '1rem' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Original dimensions: <strong>{origDims.w} &times; {origDims.h} px</strong>
          </p>

          <div className="grid grid-3" style={{ marginTop: '0.75rem' }}>
            <div>
              <label htmlFor="resizer-w" className="label">Width (px)</label>
              <input
                id="resizer-w"
                type="number"
                min={1}
                max={8000}
                className="input"
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="resizer-h" className="label">Height (px)</label>
              <input
                id="resizer-h"
                type="number"
                min={1}
                max={8000}
                className="input"
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="resizer-fmt" className="label">Output Format</label>
              <select
                id="resizer-fmt"
                className="select"
                value={format}
                onChange={(e) => setFormat(e.target.value as 'image/png' | 'image/jpeg' | 'image/webp')}
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          <div className="tool-controls">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={lockRatio} onChange={(e) => setLockRatio(e.target.checked)} />
              Maintain aspect ratio
            </label>
          </div>

          <div className="tool-controls">
            <button type="button" className="btn btn-primary" onClick={handleResize}>
              Resize Image
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSrcUrl('');
                setOrigDims(null);
                setResultUrl('');
                setResultBlob(null);
                setError('');
              }}
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {resultUrl && resultBlob && (
        <div style={{ marginTop: '1.25rem' }}>
          <div className="alert alert-success">
            Resized to {width} &times; {height} px ({formatBytes(resultBlob.size)})
          </div>
          <img
            src={resultUrl}
            alt="Resized preview"
            style={{ maxHeight: '320px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
          />
          <div className="tool-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => downloadBlob(resultBlob, `resized-${width}x${height}.${ext}`)}
            >
              Download Resized Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
