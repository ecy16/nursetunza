'use client';
import { useMemo, useState, useEffect } from 'react';
import { SPECIALTIES, SEED_NURSES, ESSENTIALS, useStore, kes } from '../lib/data';
import Marquee from '../components/Marquee';
import NurseTable from '../components/NurseTable';
const CARE_LEVELS = ['General care', 'Critical care / ICU', 'Palliative & hospice'];
import HeroArt from '../components/HeroArt';
import NurseProfile from '../components/NurseProfile';

export default function Home() {
  const [joined] = useStore('cb_nurses', []);
  const nurses = useMemo(() => [...SEED_NURSES, ...joined], [joined]);
  const [form, setForm] = useState({ name: '', phone: '', condition: '', level: 'General care', needs: [], hours: 8, days: 7 });
  const [results, setResults] = useState(false);
  const [pick, setPick] = useState(null);
  const [cart, setCart] = useState([]);
  const [booked, setBooked] = useState(false);
  const [maxRate, setMaxRate] = useState(6000);
  const set = (k, v) => setForm({ ...form, [k]: v });
  const toggle = (s) => set('needs', form.needs.includes(s) ? form.needs.filter(x => x !== s) : [...form.needs, s]);
  const SERVICES = ['Palliative & hospice', 'ICU-trained home care', 'Oxygen & ventilator support', 'Wound & burns care', 'Diabetes & BP monitoring', 'Stroke recovery', 'Dialysis support', 'Elderly care', 'Newborn & maternal care', 'Home injections & IV'];
  const PLACES = ['Westlands', 'Kilimani', 'Lavington', 'Kileleshwa', 'Karen', 'Langata', 'Upper Hill', 'Parklands', 'South B', 'South C', 'Eastleigh', 'Embakasi', 'Donholm', 'Buruburu', 'Umoja', 'Kasarani', 'Roysambu', 'Runda', 'Muthaiga', 'Ngong Road', 'Ruaka', 'Kiambu Road', 'Ruiru', 'Thika', 'Juja', 'Kikuyu', 'Rongai', 'Syokimau', 'Kitengela'];
  const wanted = [...new Set([form.level, ...form.needs])];
  const matched = nurses
    .map(n => ({ ...n, score: n.specialties.filter(s => wanted.includes(s)).length }))
    .filter(n => n.rate <= maxRate && (form.level === 'General care' ? true : n.score > 0))
    .sort((a, b) => b.score - a.score || b.rating - a.rating);

  const [preId, setPreId] = useState(null);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('nurse');
    if (id) setPreId(id);
  }, []);
  const preNurse = nurses.find(n => n.id === preId) || null;

  const careCost = pick ? pick.rate * form.hours * form.days : 0;
  const essentialsCost = cart.reduce((t, id) => t + ESSENTIALS.find(e => e.id === id).price, 0);
  const fee = Math.round(careCost * 0.1); // platform commission: your main revenue line
  const [skillQ, setSkillQ] = useState('');
  const [profile, setProfile] = useState(null);
  const ALIASES = {
    'Diabetes & hypertension': 'sugar pressure bp diabetes',
    'HIV/AIDS & ART support': 'hiv aids arv',
    'Kidney & dialysis care': 'kidney figo dialysis',
    'Elderly care': 'old age mzee cucu grandmother grandfather',
    'Maternal & newborn care': 'baby mother pregnancy postnatal',
    'Ventilator & oxygen': 'breathing oxygen',
    'Stroke recovery': 'paralysis stroke',
  };
  if (booked) return (
    <div className="wrap"><div className="ok">
      <h2>Request sent to {pick.name}</h2>
      <p>You’ll get a confirmation on {form.phone || 'your phone'} once {pick.name} accepts. Payment is held securely until care begins.</p>
      <button className="btn" onClick={() => { setBooked(false); setPick(null); setResults(false); setCart([]); setPreId(null); window.history.replaceState(null, '', '/'); }}>Start a new request</button>
    </div></div>
  );

  return (
    <div className="wrap">
      {!results && (
        <section className="hero">
          <div className="hero-left">
            <h1>A nurse who understands your family’s situation.</h1>
            <p className="lead">Choose a licensed nurse for critical, palliative or everyday care, and see the price before you decide.</p>
            <HeroArt />
            <Marquee label="Services" items={SERVICES} seconds={35} />
            <p className="mq-label">Serving Nairobi County and environs</p>
            <Marquee label="Areas we serve" items={PLACES} seconds={55} />
          </div>
          <form className="panel" onSubmit={e => { e.preventDefault(); if (preNurse) setPick(preNurse); setResults(true); window.scrollTo(0, 0); }}>
            {preNurse && (
              <div className="ok" style={{ marginBottom: 12 }}>
                You chose <strong>{preNurse.name}</strong> ({kes(preNurse.rate)}/hr).{' '}
                <button type="button" className="link" onClick={() => { setPreId(null); window.history.replaceState(null, '', '/'); }}>Choose someone else</button>
              </div>
            )}
            <h3>Tell us about the patient</h3>
            <div className="grid2">
              <div><label htmlFor="n">Your name</label><input id="n" required value={form.name} onChange={e => set('name', e.target.value)} /></div>
              <div><label htmlFor="p">Phone (M-Pesa)</label><input id="p" required value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="07…" /></div>
            </div>
            <label htmlFor="c">Condition and current situation</label>
            <textarea id="c" required value={form.condition} onChange={e => set('condition', e.target.value)} placeholder="e.g. Stage 4 lung cancer, on oxygen, needs pain management at home" />
            <label htmlFor="l">Type of care</label>
            <select id="l" value={form.level} onChange={e => set('level', e.target.value)}>{CARE_LEVELS.map(l => <option key={l}>{l}</option>)}</select>
            <label>Specific skills needed</label>
            <input
              type="search"
              aria-label="Search skills"
              placeholder="Search skills, e.g. diabetes, wound, elderly"
              value={skillQ}
              onChange={e => setSkillQ(e.target.value)}
              style={{ marginBottom: 10 }}
            />
            <div className="chips">
              {(() => {
                const q = skillQ.trim().toLowerCase();
                const list = SPECIALTIES.filter(s => !CARE_LEVELS.includes(s)).filter(
                  s => form.needs.includes(s) || !q || (s + ' ' + (ALIASES[s] || '')).toLowerCase().includes(q)
                );
                if (!list.length) return <p style={{ margin: 0 }}>No skills match “{skillQ}”. Try a different word.</p>;
                return list.map(s => (
                  <button type="button" key={s} className={'chip' + (form.needs.includes(s) ? ' on' : '')} aria-pressed={form.needs.includes(s)} onClick={() => toggle(s)}>{s}</button>
                ));
              })()}
            </div>            <div className="grid2">
              <div><label htmlFor="h">Hours per day</label><select id="h" value={form.hours} onChange={e => set('hours', +e.target.value)}>{[4, 8, 12, 24].map(h => <option key={h}>{h}</option>)}</select></div>
              <div><label htmlFor="d">Number of days</label><input id="d" type="number" min="1" value={form.days} onChange={e => set('days', Math.max(1, +e.target.value))} /></div>
            </div>
            <p style={{ marginTop: 20 }}><button className="btn gold">See matching nurses</button></p>
          </form>
        </section>
      )}

   {results && !pick && (
  <section>
    <button className="btn ghost sm" onClick={() => setResults(false)}>Edit details</button>
    <h2 style={{ marginTop: 20 }}>{matched.length} nurses match “{form.level}”</h2>
    <NurseTable
      nurses={matched}
      maxRate={maxRate}
      setMaxRate={setMaxRate}
      onSelect={n => { setPick(n); window.scrollTo(0, 0); }}
      onProfile={setProfile}
    />
    {profile && (
      <NurseProfile
        nurse={profile}
        onClose={() => setProfile(null)}
        onSelect={n => { setProfile(null); setPick(n); window.scrollTo(0, 0); }}
      />
    )}
  </section>
)}

      {pick && (
        <section>
          <button className="btn ghost sm" onClick={() => { setPick(null); setPreId(null); }}>Back to nurses</button>
          <h2 style={{ marginTop: 20 }}>Care with {pick.name}</h2>
          <div className="hero">
            <div>
              <h3>Add essentials to your order</h3>
              <p>Medical supplies delivered to the patient’s home.</p>
              <div className="shop">{ESSENTIALS.map(e => {
                const on = cart.includes(e.id); return (
                  <div key={e.id} className={'item' + (on ? ' on' : '')}><div>{e.name}<br /><strong>{kes(e.price)}</strong></div>
                    <button className="btn sm ghost" onClick={() => setCart(on ? cart.filter(x => x !== e.id) : [...cart, e.id])}>{on ? 'Remove' : 'Add'}</button></div>);
              })}</div>
            </div>
            <div className="panel">
              <h3>Summary</h3>
              <div className="row"><span>{kes(pick.rate)} × {form.hours}h × {form.days} days</span><span>{kes(careCost)}</span></div>
              <div className="row"><span>CareBridge service fee (10%)</span><span>{kes(fee)}</span></div>
              <div className="row"><span>Essentials</span><span>{kes(essentialsCost)}</span></div>
              <div className="row total"><span>Total</span><span>{kes(careCost + fee + essentialsCost)}</span></div>
              <p><button className="btn gold" onClick={() => setBooked(true)}>Send request and pay with M-Pesa</button></p>
              <div className="warn">Demo only. Payments are not connected yet.</div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
