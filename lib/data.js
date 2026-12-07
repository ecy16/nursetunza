'use client';
import { useEffect, useState } from 'react';

export const SPECIALTIES = [
  // Care levels (used as the main "type of care" choice)
  'General care', 'Palliative & hospice', 'Critical care / ICU',

  // Chronic illness, very common in Kenyan homes
  'Diabetes & hypertension', 'Stroke recovery', 'Kidney & dialysis care',
  'Heart failure & cardiac', 'Sickle cell care',

  // Infectious disease
  'HIV/AIDS & ART support', 'TB care',

  // Cancer and end of life
  'Oncology', 'Cancer pain management',

  // Procedures and equipment
  'Wound care', 'Burns care', 'Post-surgical', 'Ventilator & oxygen',
  'Tracheostomy care', 'Feeding tube (NG/PEG)', 'Catheter & stoma care',
  'Home injections & IV therapy',

  // Age and life stage
  'Elderly care', 'Dementia & neuro', 'Pediatric complex',
  'Maternal & newborn care',

  // Mobility and mind
  'Physiotherapy & mobility', 'Mental health support',
];
export const SEED_NURSES = [
  { id:'n1', name:'Wanjiru Kamau', specialties:['Palliative & hospice','Oncology'], years:12, rate:3500, city:'Nairobi', license:'NCK-48213', bio:'Hospice nurse. I focus on comfort, pain control and supporting the family.', rating:4.9 },
  { id:'n2', name:'Otieno Ouma', specialties:['Critical care / ICU','Ventilator & oxygen'], years:9, rate:5200, city:'Nairobi', license:'NCK-39107', bio:'Former ICU nurse. Comfortable with ventilators, tracheostomy and home oxygen.', rating:4.8 },
  { id:'n3', name:'Amina Hassan', specialties:['General care','Post-surgical','Wound care'], years:6, rate:2200, city:'Nairobi', license:'NCK-55890', bio:'Daily care, medication schedules, dressings and recovery support.', rating:4.7 },
  { id:'n4', name:'Grace Chebet', specialties:['Dementia & neuro','General care'], years:8, rate:2800, city:'Nairobi', license:'NCK-41766', bio:'Patient, calm care for stroke, Parkinson’s and dementia.', rating:4.9 },
  { id:'n5', name:'Peter Mwangi', specialties:['Oncology','Palliative & hospice','Wound care'], years:14, rate:4000, city:'Nairobi', license:'NCK-30452', bio:'Chemo side-effect management, port care, end-of-life support.', rating:4.8 },
  { id:'n6', name:'Test Test', specialties:['Palliative & hospice','Oncology'], years:12, rate:2500, city:'Nairobi', license:'NCK-48219', bio:'Hospice nurse. I focus on comfort, pain control and supporting the family.', rating:4.9 },

];

export const SEED_REVIEWS = {
  n1: [{ who: 'Mary K.', stars: 5, when: 'Oct 2026', text: 'Wanjiru kept my mother comfortable and explained everything to us calmly.' }],
  n2: [{ who: 'David O.', stars: 5, when: 'Nov 2026', text: 'Confident with the oxygen and suction equipment. We felt safe having Otieno at home.' }],
  n3: [{ who: 'Faith N.', stars: 5, when: 'Sep 2026', text: 'Dressings done neatly and medicines always on time after my surgery.' }],
  n4: [{ who: 'Samuel M.', stars: 5, when: 'Nov 2026', text: 'Very patient with my father, who has dementia. He looks forward to her visits.' }],
  n5: [{ who: 'Joyce W.', stars: 5, when: 'Oct 2026', text: 'Peter helped manage the chemo side effects and supported the whole family.' }],
};

export const ESSENTIALS = [
  { id:'e1', name:'Pulse oximeter', price:2500 },
  { id:'e2', name:'Oxygen concentrator (monthly rental)', price:12000 },
  { id:'e3', name:'Pressure-relief mattress', price:9500 },
  { id:'e4', name:'Adult briefs, 30 pack', price:1800 },
  { id:'e5', name:'Wound dressing kit', price:1200 },
  { id:'e6', name:'Digital BP monitor', price:3800 },
  { id:'e7', name:'Nutrition shakes, 12 pack', price:3200 },
];

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

// Demo storage in the browser. Swap for a database + auth (see README).
export function useStore(key, initial) {
  const [v, setV] = useState(initial);
  useEffect(() => setV(read(key, initial)), [key]);
  const set = (nv) => { setV(nv); try { localStorage.setItem(key, JSON.stringify(nv)); } catch {} };
  return [v, set];
}

export const kes = (n) => 'KES ' + n.toLocaleString();
