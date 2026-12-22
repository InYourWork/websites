import { MODEL_URLS } from '../three/models';

export const PRODUCTS = {
  vanilla: { name: 'Vanilla Bean Candle', price: '€28.00', glb: MODEL_URLS['vanilla'], box: [193,361,553,700], label: ['VANILLA BEAN','SCENTED CANDLE'], labelBottom: 0.2, labelH: 0.62, bodyH: 0.72, anchorH: 0.70 },
  fig: { name: 'Fig & Cedar Candle', price: '€42.00', glb: MODEL_URLS['fig'], box: [374,563,438,698], label: ['FIG & CEDAR','SCENTED CANDLE'], labelBottom: 0.33, labelH: 0.38, bodyH: 0.86, anchorH: 0.82 },
  reed: { name: 'Fig & Cedar Diffuser', price: '€54.00', glb: MODEL_URLS['reed'], box: [593,762,348,700], label: ['FIG & CEDAR','REED DIFFUSER'], labelBottom: 0.17, labelH: 0.25, bodyH: 1.0, anchorH: 0.66 },
  pillar: { name: 'Lemon Zest Pillar', price: '€24.00', glb: null, box: [771,909,373,697], label: ['LEMON ZEST','PILLAR CANDLE'], labelBottom: 0.47, labelH: 0.25, bodyH: 1.0, anchorH: 0.84 },
  votive: { name: 'Fig & Cedar Votive', price: '€16.00', glb: MODEL_URLS['votive'], box: [914,1056,572,697], label: ['FIG & CEDAR','VOTIVE'], labelBottom: 0.14, labelH: 0.62, bodyH: 0.86, anchorH: 0.62 },
  tea: { name: 'Black Tea Candle', price: '€46.00', glb: MODEL_URLS['tea'], box: [1074,1262,446,698], label: ['BLACK TEA','SCENTED CANDLE'], labelBottom: 0.24, labelH: 0.5, bodyH: 1.0, anchorH: 0.70 }
};

export const CUT_POSE = {
  vanilla: { rx:0, ry:-.34, rz:0, dx:-.55, dy:0, dz:.4 },
  fig:     { rx:0, ry:.42,  rz:0, dx:-.25, dy:0, dz:0 },
  reed:    { rx:0, ry:-.26, rz:0, dx:0,    dy:0, dz:-.3 },
  pillar:  { rx:0, ry:.3,   rz:0, dx:.25,  dy:0, dz:.2 },
  votive:  { rx:0, ry:.5,   rz:0, dx:.4,   dy:0, dz:.3 },
  tea:     { rx:0, ry:-.4,  rz:0, dx:.5,   dy:0, dz:-.2 }
};

export const SHIPPING = [
  { id: 'std',     label: 'Standard',   desc: '3–5 working days',  cost: 4.90,  freeOver: 60 },
  { id: 'express', label: 'Express',    desc: '1–2 working days',  cost: 12.90, freeOver: Infinity },
  { id: 'collect', label: 'Click & Collect', desc: 'Ready in 2h, pick up in store', cost: 0, freeOver: 0 }
];

export const PAYMENTS = [
  { id: 'card',   label: 'Card',        desc: 'Visa, Mastercard, Amex' },
  { id: 'paypal', label: 'PayPal',      desc: 'Redirects to PayPal (demo)' },
  { id: 'klarna', label: 'Klarna',      desc: 'Pay in 3 — 0% interest' }
];

export const STORES = [
  { name: 'Amsterdam', city: 'Netherlands', address: 'Keizersgracht 241, 1016 EA', hours: 'Mon–Sat 10:00–18:00', phone: '+31 20 123 4567' },
  { name: 'Copenhagen', city: 'Denmark',    address: 'Bredgade 32, 1260 København', hours: 'Mon–Fri 10:00–18:00 · Sat 11:00–16:00', phone: '+45 32 12 45 67' },
  { name: 'Paris',      city: 'France',     address: '14 Rue Saint-Honoré, 75001', hours: 'Tue–Sat 10:30–19:00', phone: '+33 1 42 00 12 34' },
  { name: 'Berlin',     city: 'Germany',    address: 'Mulackstraße 12, 10119', hours: 'Mon–Sat 11:00–19:00', phone: '+49 30 1234 5678' }
];
