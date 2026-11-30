import { useEffect, useRef, useState } from 'react';
import { LINES } from '../content.js';

export default function Subtitles() {
  const root = useRef(null);
  const [done, setDone] = useState(false);
  const state = useRef({ p: 0, holding: false, raf: null, last: 0 });

  const write = (p) => root.current.style.setProperty('--hold', p.toFixed(3));
  const run = () => {
    const s = state.current;
    if (s.raf !== null) return;
    const step = (now) => {
      const dt = Math.min(250, now - (s.last || now));
      s.last = now;
      s.p = Math.min(1, Math.max(0, s.p + (s.holding ? dt / 1800 : -dt / 900)));
      write(s.p);
      if (s.p >= 1) { setDone(true); s.raf = null; s.last = 0; return; }
      if (!s.holding && s.p <= 0) { s.raf = null; s.last = 0; return; }
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  };
  const press = () => {
    if (done) { setDone(false); state.current.p = 0; write(0); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { state.current.p = 1; write(1); setDone(true); return; }
    state.current.holding = true;
    run();
  };
  const release = () => { state.current.holding = false; if (!done) run(); };
  useEffect(() => () => cancelAnimationFrame(state.current.raf), []);

  return (
    <section ref={root} className="relative border-y border-white/10 bg-deep/70 py-28 lg:py-36" style={{ '--hold': 0 }}>
      <div className="wrap">
        <p className="kicker mb-5">Try it yourself</p>
        <h2 className="h2 max-w-[18ch]">Turn off the subtitles.</h2>
        <p className="mt-6 max-w-[52ch] text-lg text-muted">Press and hold the button. Watch the Spanish fade until only English is left. That is the moment we work toward with you.</p>
        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {LINES.map(([en, es]) => (
            <li key={en} className="grid gap-2 py-6 md:grid-cols-2 md:items-baseline md:gap-10">
              <p lang="en" className="font-display text-2xl md:text-3xl">{en}</p>
              <p lang="es" className="sub text-xl" style={{ opacity: 'calc(1 - var(--hold))', filter: 'blur(calc(var(--hold) * 6px))' }}>{es}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            className="btn btn-primary relative touch-none select-none overflow-hidden"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); press(); }}
            onPointerUp={release}
            onPointerCancel={release}
            onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } }}
            onKeyUp={release}
            onContextMenu={(e) => e.preventDefault()}
          >
            <span aria-hidden="true" className="absolute inset-0 origin-left bg-gold" style={{ transform: 'scaleX(var(--hold))' }} />
            <span className="relative">{done ? 'Bring subtitles back' : 'Hold to turn off subtitles'}</span>
          </button>
          <p aria-live="polite" className="font-display text-xl">
            {done && <>No subtitles needed. <a href="#programs" className="text-sky underline underline-offset-4">Find your level</a></>}
          </p>
        </div>
      </div>
    </section>
  );
}
