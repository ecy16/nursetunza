'use client';
import { useState } from 'react';
import { SPECIALTIES, useStore } from '../../lib/data';
import { Avatar } from '../../components/NurseTable';

function resizePhoto(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 320 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = img.width * s; c.height = img.height * s;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = rej;
    img.src = url;
  });
}
export default function Join() {
  const [list, setList] = useStore('cb_nurses', []);
  const [f, setF] = useState({ name:'', license:'', years:1, rate:2500, city:'Nairobi', bio:'', specialties:[],photo:''  });
  const [done, setDone] = useState(false);
  const set = (k, v) => setF({ ...f, [k]: v });
  const toggle = (s) => set('specialties', f.specialties.includes(s) ? f.specialties.filter(x => x !== s) : [...f.specialties, s]);
  if (done) return <div className="wrap"><div className="ok"><h2>You’re on the list, {f.name.split(' ')[0]}</h2><p>We’ll check your licence number and contact you. Once approved, your profile appears to families searching for your specialties.</p></div></div>;

  return (
    <div className="wrap" style={{ maxWidth: 680 }}>
      <h2>Join as a nurse</h2>
      <p>Set your specialties and hourly rate. Families see your price before they choose you.</p>
      
      <form className="panel" onSubmit={e => { e.preventDefault(); if (!f.specialties.length) return alert('Choose at least one specialty.'); setList([...list, { ...f, id: 'u' + Date.now(), rating: 5.0 }]); setDone(true); }}>
        <label htmlFor="ph">Profile photo (optional)</label>
<div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
  <Avatar nurse={{ id: 'preview', name: f.name || 'Nurse', photo: f.photo }} size={72} />
  <input id="ph" type="file" accept="image/*"
    onChange={async e => {
      const file = e.target.files[0];
      if (!file) return;
      try { set('photo', await resizePhoto(file)); } catch { alert('That image could not be read. Try a JPG or PNG.'); }
    }} />
</div>
<small>A clear, friendly face photo helps families trust you.</small>
        <label htmlFor="a">Full name</label><input id="a" required value={f.name} onChange={e => set('name', e.target.value)} />
        <div className="grid2">
          <div><label htmlFor="b">Nursing Council licence no.</label><input id="b" required value={f.license} onChange={e => set('license', e.target.value)} /></div>
          <div><label htmlFor="y">Years of experience</label><input id="y" type="number" min="0" value={f.years} onChange={e => set('years', +e.target.value)} /></div>
        </div>
        <label>Specialties</label>
        <div className="chips">{SPECIALTIES.map(s => <button type="button" key={s} className={'chip' + (f.specialties.includes(s) ? ' on' : '')} aria-pressed={f.specialties.includes(s)} onClick={() => toggle(s)}>{s}</button>)}</div>
        <label htmlFor="r">Your rate per hour (KES)</label><input id="r" type="number" min="500" step="100" value={f.rate} onChange={e => set('rate', +e.target.value)} />
        <label htmlFor="o">About you</label><textarea id="o" required value={f.bio} onChange={e => set('bio', e.target.value)} placeholder="Experience, equipment you’re comfortable with, languages" />
        <p><button className="btn gold">Create my profile</button></p>
      </form>
    </div>
  );
}
