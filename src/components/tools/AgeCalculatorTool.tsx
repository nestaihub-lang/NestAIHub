import { useState, useMemo } from 'react';

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function AgeCalculatorTool() {
  const [dob, setDob] = useState('2000-01-15');
  const [target, setTarget] = useState(getTodayIso);

  const result = useMemo(() => {
    if (!dob || !target) return { error: 'Please select both dates.' };
    const birth = new Date(`${dob}T00:00:00`);
    const asOf = new Date(`${target}T00:00:00`);
    if (Number.isNaN(birth.getTime()) || Number.isNaN(asOf.getTime())) {
      return { error: 'Invalid date selected.' };
    }
    if (asOf < birth) {
      return { error: 'Target date must be on or after the date of birth.' };
    }

    let years = asOf.getFullYear() - birth.getFullYear();
    let months = asOf.getMonth() - birth.getMonth();
    let days = asOf.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(asOf.getFullYear(), asOf.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((asOf.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;

    return { years, months, days, totalDays, totalMonths, error: '' };
  }, [dob, target]);

  return (
    <div className="tool-workspace">
      <div className="grid grid-2">
        <div>
          <label htmlFor="dob-input" className="label">Date of Birth</label>
          <input id="dob-input" type="date" className="input" value={dob} onChange={(e) => setDob(e.target.value)} />
        </div>
        <div>
          <label htmlFor="target-input" className="label">Calculate Age As Of</label>
          <input id="target-input" type="date" className="input" value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
      </div>

      <div className="tool-controls">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setDob('');
            setTarget(getTodayIso());
          }}
        >
          Reset
        </button>
      </div>

      {result.error ? (
        <div className="alert alert-error" role="alert">{result.error}</div>
      ) : (
        <div className="stats-grid" aria-live="polite">
          <div className="stat-box">
            <span className="stat-value">{result.years}</span>
            <span className="stat-label">Years</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{result.months}</span>
            <span className="stat-label">Months</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{result.days}</span>
            <span className="stat-label">Days</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{result.totalMonths?.toLocaleString()}</span>
            <span className="stat-label">Total Months</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{result.totalDays?.toLocaleString()}</span>
            <span className="stat-label">Total Days</span>
          </div>
        </div>
      )}
    </div>
  );
}
