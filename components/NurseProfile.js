'use client';
import { useEffect } from 'react';
import { Avatar } from './NurseTable';
import { SEED_REVIEWS, kes } from '../lib/data';

export default function NurseProfile({ nurse, onClose, onSelect }) {
  useEffect(() => {
    const esc = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  const reviews = nurse.reviews || SEED_REVIEWS[nurse.id] || [];
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={`${nurse.name} profile`} onClick={e => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close profile">×</button>
        <div className="prof-head">
          <Avatar nurse={nurse} size={120} />
          <div>
            <h2 style={{ margin: 0 }}>{nurse.name}</h2>
            <p style={{ margin: '4px 0' }}>{nurse.years} years experience · {nurse.rating} rating · {nurse.city}</p>
            <small>Licence {nurse.license}</small>
          </div>
        </div>
        <p>{nurse.bio}</p>
        <div className="chips">{nurse.specialties.map(s => <span className="tag" key={s}>{s}</span>)}</div>
        <h3 style={{ marginTop: 22 }}>Reviews from families</h3>
        {reviews.length === 0
          ? <p>No reviews yet. Reviews appear after this nurse completes a booking.</p>
          : reviews.map((r, i) => (
            <blockquote className="review" key={i}>
              <div aria-label={`${r.stars} out of 5`}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
              <p style={{ margin: '4px 0' }}>{r.text}</p>
              <small>{r.who}, {r.when}</small>
            </blockquote>
          ))}
        <div className="prof-foot">
          <div className="price">{kes(nurse.rate)}<small>per hour</small></div>
          <button className="btn gold" onClick={() => onSelect(nurse)}>Select {nurse.name.split(' ')[0]}</button>
        </div>
      </div>
    </div>
  );
}