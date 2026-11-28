import { useState } from 'react';
import { copyText, downloadTextFile } from './toolHelpers';

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField);
        currentField = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField !== '' || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((cell) => cell.trim() !== ''));
}

export default function CsvToJsonTool() {
  const [csv, setCsv] = useState('');
  const [jsonOut, setJsonOut] = useState('');
  const [hasHeader, setHasHeader] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
      setError('Please upload a valid .csv file.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      setCsv(String(reader.result ?? ''));
    };
    reader.readAsText(file);
  };

  const handleConvert = () => {
    setError('');
    if (!csv.trim()) {
      setError('Please paste CSV text or upload a CSV file.');
      setJsonOut('');
      return;
    }
    try {
      const rows = parseCsvRows(csv);
      if (rows.length === 0) {
        setError('No CSV rows found.');
        setJsonOut('');
        return;
      }

      let result: unknown;
      if (hasHeader) {
        const headers = rows[0].map((h, idx) => h.trim() || `column_${idx + 1}`);
        if (rows.length < 2) {
          setError('CSV has a header row but no data rows.');
          setJsonOut('');
          return;
        }
        result = rows.slice(1).map((row) => {
          const obj: Record<string, string> = {};
          headers.forEach((header, idx) => {
            obj[header] = (row[idx] ?? '').trim();
          });
          return obj;
        });
      } else {
        result = rows;
      }
      setJsonOut(JSON.stringify(result, null, 2));
    } catch {
      setError('Could not parse CSV input.');
      setJsonOut('');
    }
  };

  const handleCopy = async () => {
    if (await copyText(jsonOut)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="tool-workspace">
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="csv-file" className="label">Upload CSV file (optional)</label>
        <input id="csv-file" type="file" accept=".csv,text/csv" className="input" onChange={handleFileUpload} />
      </div>

      <label htmlFor="csv-input" className="label">Or paste CSV data</label>
      <textarea
        id="csv-input"
        className="textarea"
        style={{ fontFamily: 'var(--font-mono)' }}
        placeholder={'name,role,active\nAlice,Editor,true\nBob,Developer,true'}
        value={csv}
        onChange={(e) => setCsv(e.target.value)}
      />

      <div className="tool-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={hasHeader} onChange={(e) => setHasHeader(e.target.checked)} />
          First row is header
        </label>
      </div>

      <div className="tool-controls">
        <button type="button" className="btn btn-primary" onClick={handleConvert}>
          Convert to JSON
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setCsv('');
            setJsonOut('');
            setError('');
          }}
          disabled={!csv && !jsonOut && !error}
        >
          Reset
        </button>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {jsonOut && (
        <div style={{ marginTop: '1rem' }}>
          <label htmlFor="csv-json-out" className="label">JSON Output</label>
          <textarea
            id="csv-json-out"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)' }}
            readOnly
            value={jsonOut}
          />
          <div className="tool-controls">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => downloadTextFile(jsonOut, 'converted.json', 'application/json')}
            >
              Download .json
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
