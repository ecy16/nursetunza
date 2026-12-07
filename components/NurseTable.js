'use client';
import { useState } from 'react';
import { SPECIALTIES, kes } from '../lib/data';

const TONES = ['#8A5A3C', '#6B4430', '#A66E4B', '#5A3825'];
const SCRUBS = ['#2A7F7A', '#3E6FA3', '#7A5AA6', '#B3412C'];

export function Avatar({ nurse, size = 52 }) {
  if (nurse.photo) return <img src={nurse.photo} alt={nurse.name} width={size} height={size} style={{ borderRadius: '50%', objectFit: 'cover' }} />;
  const h = [...nurse.id].reduce((t, c) => t + c.charCodeAt(0), 0);
  const skin = TONES[h % 4], scrub = SCRUBS[(h >> 1) % 4], bun = h % 2 === 0;
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" role="img" aria-label={`Portrait of ${nurse.name}`}>
      <circle cx="30" cy="30" r="30" fill="#DCE9E8" />
      <path d="M8 60q0-20 22-20t22 20z" fill={scrub} />
      <path d="M25 42l5 7 5-7" stroke="#fff" strokeWidth="2" fill="none" />
      <circle cx="30" cy="27" r="11" fill={skin} />
      {bun && <circle cx="30" cy="12" r="5" fill="#1c1c1c" />}
      <path d="M19 26a11 11 0 0 1 22 0q-11-6-22 0z" fill="#1c1c1c" />
      <path d="M26 31q4 3 8 0" stroke="#2b1a10" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export default function NurseTable({ nurses, maxRate, setMaxRate, onSelect,onProfile }) {
  const [q, setQ] = useState('');
  const [spec, setSpec] = useState('');
  const [minYears, setMinYears] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState({ key: 'best', dir: 1 });

  const rows = nurses
    .filter(n => (!q || n.name.toLowerCase().includes(q.toLowerCase())) &&
      (!spec || n.specialties.includes(spec)) && n.years >= minYears && n.rating >= minRating)
    .sort((a, b) => {
      const k = sort.key;
      if (k === 'best') return (b.score - a.score || b.rating - a.rating);
      const x = k === 'name' ? a.name : a[k], y = k === 'name' ? b.name : b[k];
      return (x > y ? 1 : x < y ? -1 : 0) * sort.dir;
    });

  const head = (key, label) => (
    <th aria-sort={sort.key === key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
      <button className="th" onClick={() => setSort({ key, dir: sort.key === key ? -sort.dir : 1 })}>
        {label} {sort.key === key ? (sort.dir === 1 ? '▲' : '▼') : ''}
      </button>
    </th>
  );
  const reset = () => { setQ(''); setSpec(''); setMinYears(0); setMinRating(0); setMaxRate(8000); setSort({ key: 'best', dir: 1 }); };

  return (
    <div>
      <div className="filters">
        <div><label htmlFor="fq">Search name</label><input id="fq" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Wanjiru" /></div>
        <div><label htmlFor="fs">Specialty</label>
          <select id="fs" value={spec} onChange={e => setSpec(e.target.value)}>
            <option value="">All specialties</option>{SPECIALTIES.map(s => <option key={s}>{s}</option>)}
          </select></div>
        <div><label htmlFor="fy">Experience</label>
          <select id="fy" value={minYears} onChange={e => setMinYears(+e.target.value)}>
            <option value={0}>Any</option><option value={5}>5+ years</option><option value={10}>10+ years</option>
          </select></div>
        <div><label htmlFor="fr">Rating</label>
          <select id="fr" value={minRating} onChange={e => setMinRating(+e.target.value)}>
            <option value={0}>Any</option><option value={4.5}>4.5 and up</option><option value={4.8}>4.8 and up</option>
          </select></div>
        <div><label htmlFor="mr">Max rate: {kes(maxRate)}/hr</label>
          <input id="mr" type="range" min="1500" max="8000" step="100" value={maxRate} onChange={e => setMaxRate(+e.target.value)} /></div>
      </div>

      <p className="count" aria-live="polite">Showing {rows.length} of {nurses.length} nurses. <button className="link" onClick={reset}>Reset filters</button></p>

      {rows.length === 0 ? <p>No nurses match these filters. Reset the filters or raise the maximum rate.</p> : (
        <div className="tablewrap">
          <table className="ntable">
            <thead><tr>
              <th>Photo</th>{head('name', 'Nurse')}<th>Specialties</th>{head('years', 'Experience')}{head('rating', 'Rating')}{head('rate', 'Rate/hr')}<th>Action</th>
            </tr></thead>
           <tbody>
  {rows.map(n => (
    <tr key={n.id}>
      <td data-label=""><Avatar nurse={n} /></td>
      <td data-label="Nurse"><strong>{n.name}</strong><br /><small>Licence {n.license}</small>
        {n.score > 0 && <div className="match">Matches {n.score} of your needs</div>}</td>
      <td data-label="Specialties"><div className="chips">{n.specialties.map(s => <span className="tag" key={s}>{s}</span>)}</div></td>
      <td data-label="Experience">{n.years} yrs</td>
      <td data-label="Rating">{n.rating}</td>
      <td data-label="Rate/hr"><strong>{kes(n.rate)}</strong></td>
      <td data-label="">
        <button className="btn sm" onClick={() => onSelect(n)}>Select</button>{' '}
        <button className="btn sm ghost" onClick={() => onProfile(n)}>View profile</button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      )}
    </div>
  );
}