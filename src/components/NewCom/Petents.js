'use client';

import { useEffect, useState } from 'react';

const BASE = 'https://ik.imagekit.io/vtbtnuxcb/pettens/';

const national = [
  { title: 'High Speed V.T.O.L. Drone', number: '400661-001', status: 'Granted', pdf: `${BASE}400661-001.pdf?updatedAt=1749154630693` },
  { title: 'IoT Based Smart Drip Irrigation System', number: '202211058572', status: 'Published', pdf: `${BASE}Drip%20Irrigation.pdf?updatedAt=1749154625225` },
  { title: 'Optimized Hybrid Drone Using Ionic Propulsion Along with Toroidal Propellers', number: '202411018436', status: 'Published' },
];

const international = [
  { title: 'Device for Distribution and Monitoring of Nutrients for Hydroponics', number: '6326599', pdf: `${BASE}Hydroponic%20Patent%20Certificate%20.pdf?updatedAt=1749154630903` },
  { title: 'Medi-Drone: Medicine Delivery Drone', number: '6317960', pdf: `${BASE}Medi-Drone%20%20Medicine%20Delivery%20dron.pdf?updatedAt=1749154630520` },
  { title: 'Printed Circuit Board', number: '6328234', pdf: `${BASE}Printed%20Circuit%20board.pdf?updatedAt=1749154631050` },
  { title: 'Light Weight Drone', number: '6299404', pdf: `${BASE}LIGHT%20WEIGHT%20DRONE.pdf?updatedAt=1749154630055` },
  { title: '16 Rotor High Payload Drone', number: '6304506', pdf: `${BASE}HIGH%20PAYLOAD%2016%20ROTORS%20AERIAL%20SYSTEM.pdf?updatedAt=1749154630368` },
  { title: '32 Rotor High Payload Drone', number: '6312678', pdf: `${BASE}32%20Rotor%20Patent%20Certificate%20.pdf?updatedAt=1749154630449` },
  { title: 'Remote Controlled Helicopter Drone', number: '6309933', pdf: `${BASE}Remote%20Controlled%20Helicopter%20drone.pdf?updatedAt=1749154630190` },
];

const groups = [
  { heading: 'National Patents (India)', label: 'Application No.', items: national },
  { heading: 'International Design Patents (United Kingdom)', label: 'Design No.', items: international },
];

function PdfModal({ patent, onClose }) {
  const [loading, setLoading] = useState(true);
  const [src, setSrc] = useState('');

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    setSrc(isMobile ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(patent.pdf)}` : patent.pdf);

    const onKey = (e) => e.key === 'Escape' && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [patent, onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/70 sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={patent.title}
        className="flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden bg-white sm:h-[90dvh] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-900 sm:text-base">{patent.title}</h3>
          <a href={patent.pdf} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-medium text-blue-800 underline underline-offset-4">
            Open PDF
          </a>
          <button autoFocus onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-800 hover:bg-slate-200">
            &times;
          </button>
        </div>
        <div className="relative flex-1 bg-slate-100">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-800 border-t-transparent" />
            </div>
          )}
          {src && <iframe src={src} title={patent.title} onLoad={() => setLoading(false)} className="relative h-full w-full border-0" />}
        </div>
      </div>
    </div>
  );
}

export default function CardSpotlightPatents() {
  const [selected, setSelected] = useState(null);
  const [close] = useState(() => () => setSelected(null));

  return (
    <div className="space-y-14 sm:space-y-20">
      {groups.map((group) => (
        <section key={group.heading}>
          <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-blue-900 pb-3">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{group.heading}</h2>
            <span className="shrink-0 text-sm text-slate-600">{group.items.length} patents</span>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {group.items.map((patent) => (
              <li key={patent.number} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-800 sm:p-6">
                <h3 className="text-base font-semibold leading-snug text-slate-900 sm:text-lg">{patent.title}</h3>
                <p className="mt-3 break-words text-sm text-slate-600">
                  {group.label} <span className="font-semibold text-slate-900">{patent.number}</span>
                </p>
                <div className="mt-auto flex min-h-[3.75rem] flex-wrap items-end justify-between gap-3 pt-5">
                  {patent.status ? (
                    <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${patent.status === 'Granted' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-900'}`}>
                      {patent.status}
                    </span>
                  ) : (
                    <span />
                  )}
                  {patent.pdf && (
                    <button onClick={() => setSelected(patent)} className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900">
                      View certificate
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {selected && <PdfModal patent={selected} onClose={close} />}
    </div>
  );
}