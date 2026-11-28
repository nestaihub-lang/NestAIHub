import { useState, useMemo } from 'react';

export default function ReadingTimeCalculatorTool() {
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(200);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const totalSeconds = words > 0 ? Math.round((words / wpm) * 60) : 0;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return { words, minutes, seconds };
  }, [text, wpm]);

  return (
    <div className="tool-workspace">
      <label htmlFor="rt-input" className="label">Paste article, script, or speech</label>
      <textarea
        id="rt-input"
        className="textarea"
        placeholder="Paste your text here to estimate reading or speaking duration..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div style={{ marginTop: '1rem' }}>
        <label htmlFor="rt-wpm" className="label">Reading Speed: {wpm} words per minute (WPM)</label>
        <input
          id="rt-wpm"
          type="range"
          min={100}
          max={350}
          step={10}
          value={wpm}
          onChange={(e) => setWpm(Number(e.target.value))}
          style={{ width: '100%' }}
        />
        <div className="tool-controls">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setWpm(130)}>
            Speaking (130 WPM)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setWpm(200)}>
            Average (200 WPM)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setWpm(260)}>
            Fast (260 WPM)
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setText('')} disabled={!text}>
            Reset
          </button>
        </div>
      </div>

      <div className="stats-grid" aria-live="polite">
        <div className="stat-box">
          <span className="stat-value">{stats.words}</span>
          <span className="stat-label">Total Words</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">
            {stats.minutes}m {stats.seconds}s
          </span>
          <span className="stat-label">Estimated Time</span>
        </div>
      </div>
    </div>
  );
}
