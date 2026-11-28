import { useState, useMemo } from 'react';

function getStandardGrade(pct: number): string {
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B';
  if (pct >= 60) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
}

export default function StudentMarksCalculatorTool() {
  const [obtained, setObtained] = useState('435');
  const [total, setTotal] = useState('500');
  const [showGrade, setShowGrade] = useState(true);

  const calc = useMemo(() => {
    if (obtained === '' || total === '') return { error: 'Enter both obtained and total marks.' };
    const ob = Number(obtained);
    const tot = Number(total);
    if (Number.isNaN(ob) || Number.isNaN(tot) || tot <= 0) {
      return { error: 'Total marks must be greater than 0.' };
    }
    if (ob < 0) {
      return { error: 'Obtained marks cannot be negative.' };
    }
    if (ob > tot) {
      return { error: 'Obtained marks cannot exceed total marks.' };
    }
    const pct = (ob / tot) * 100;
    return {
      pct: pct.toFixed(2),
      grade: getStandardGrade(pct),
      error: '',
    };
  }, [obtained, total]);

  return (
    <div className="tool-workspace">
      <div className="grid grid-2">
        <div>
          <label htmlFor="marks-obtained" className="label">Obtained Marks</label>
          <input
            id="marks-obtained"
            type="number"
            min={0}
            className="input"
            value={obtained}
            onChange={(e) => setObtained(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="marks-total" className="label">Total Marks</label>
          <input
            id="marks-total"
            type="number"
            min={1}
            className="input"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />
        </div>
      </div>

      <div className="tool-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={showGrade} onChange={(e) => setShowGrade(e.target.checked)} />
          Include optional grade calculation (standard reference scale)
        </label>
      </div>

      <div className="tool-controls">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setObtained('');
            setTotal('');
          }}
        >
          Reset
        </button>
      </div>

      {calc.error ? (
        <div className="alert alert-error" role="alert">{calc.error}</div>
      ) : (
        <>
          <div className="stats-grid" aria-live="polite">
            <div className="stat-box">
              <span className="stat-value">{calc.pct}%</span>
              <span className="stat-label">Percentage</span>
            </div>
            {showGrade && (
              <div className="stat-box">
                <span className="stat-value">{calc.grade}</span>
                <span className="stat-label">Reference Grade</span>
              </div>
            )}
          </div>
          {showGrade && (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.85rem' }}>
              Grading rule used: A+ (90%+), A (80–89.99%), B (70–79.99%), C (60–69.99%), D (50–59.99%), F (&lt;50%).
            </p>
          )}
        </>
      )}
    </div>
  );
}
