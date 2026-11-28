import { useState } from 'react';

export default function PercentageCalculatorTool() {
  const [pctA, setPctA] = useState('15');
  const [valB, setValB] = useState('200');

  const [partX, setPartX] = useState('45');
  const [wholeY, setWholeY] = useState('180');

  const [oldVal, setOldVal] = useState('120');
  const [newVal, setNewVal] = useState('150');

  const res1 =
    pctA !== '' && valB !== '' && !Number.isNaN(Number(pctA)) && !Number.isNaN(Number(valB))
      ? ((Number(pctA) / 100) * Number(valB)).toFixed(2).replace(/\.00$/, '')
      : '—';

  const res2 =
    partX !== '' && wholeY !== '' && Number(wholeY) !== 0
      ? ((Number(partX) / Number(wholeY)) * 100).toFixed(2).replace(/\.00$/, '') + '%'
      : Number(wholeY) === 0
      ? 'Cannot divide by 0'
      : '—';

  let res3 = '—';
  if (oldVal !== '' && newVal !== '') {
    const o = Number(oldVal);
    const n = Number(newVal);
    if (o === 0) {
      res3 = 'Cannot calculate from 0';
    } else {
      const diffPct = ((n - o) / Math.abs(o)) * 100;
      const sign = diffPct > 0 ? '+' : '';
      res3 = `${sign}${diffPct.toFixed(2).replace(/\.00$/, '')}% (${diffPct >= 0 ? 'Increase' : 'Decrease'})`;
    }
  }

  return (
    <div className="tool-workspace" style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>1. What is X% of Y?</h3>
        <div className="grid grid-3" style={{ alignItems: 'end' }}>
          <div>
            <label htmlFor="pct-a" className="label">Percentage (%)</label>
            <input id="pct-a" type="number" className="input" value={pctA} onChange={(e) => setPctA(e.target.value)} />
          </div>
          <div>
            <label htmlFor="val-b" className="label">Value (Y)</label>
            <input id="val-b" type="number" className="input" value={valB} onChange={(e) => setValB(e.target.value)} />
          </div>
          <div className="stat-box">
            <span className="stat-value">{res1}</span>
            <span className="stat-label">Result</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>2. X is what % of Y?</h3>
        <div className="grid grid-3" style={{ alignItems: 'end' }}>
          <div>
            <label htmlFor="part-x" className="label">Part (X)</label>
            <input id="part-x" type="number" className="input" value={partX} onChange={(e) => setPartX(e.target.value)} />
          </div>
          <div>
            <label htmlFor="whole-y" className="label">Total (Y)</label>
            <input id="whole-y" type="number" className="input" value={wholeY} onChange={(e) => setWholeY(e.target.value)} />
          </div>
          <div className="stat-box">
            <span className="stat-value">{res2}</span>
            <span className="stat-label">Percentage</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>3. Percentage Increase / Decrease</h3>
        <div className="grid grid-3" style={{ alignItems: 'end' }}>
          <div>
            <label htmlFor="old-val" className="label">Original Value</label>
            <input id="old-val" type="number" className="input" value={oldVal} onChange={(e) => setOldVal(e.target.value)} />
          </div>
          <div>
            <label htmlFor="new-val" className="label">New Value</label>
            <input id="new-val" type="number" className="input" value={newVal} onChange={(e) => setNewVal(e.target.value)} />
          </div>
          <div className="stat-box">
            <span className="stat-value" style={{ fontSize: '1.15rem' }}>{res3}</span>
            <span className="stat-label">Change</span>
          </div>
        </div>
      </div>

      <div className="tool-controls" style={{ margin: 0 }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setPctA('');
            setValB('');
            setPartX('');
            setWholeY('');
            setOldVal('');
            setNewVal('');
          }}
        >
          Reset All
        </button>
      </div>
    </div>
  );
}
