import { useEffect, useRef } from 'react';
import { BANDS } from '../content.js';

const VIDEO_URL = './assets/video/hero-scrub.mp4';
const POSTER_URL = './assets/video/hero-poster.jpg';
// keep identical to the media query list in index.css
const GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
];

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

export default function Hero() {
  const filmRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const labelRef = useRef(null);
  const shadeRef = useRef(null);

  useEffect(() => {
    const film = filmRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const bands = [...film.querySelectorAll('.band')].map((el, i) => ({ el, range: BANDS[i].range, op: -1, k: -1 }));
    const abort = new AbortController();
    let target = 0, shown = 0, raf = null, last = 0, loadK = 0, loadRaf = null;
    let busy = false, pending = null, on = false, started = false, url = null, visible = true;

    const progress = () => {
      const r = film.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - innerHeight));
    };

    const seek = (t) => {
      if (!video.duration) return;
      if (busy) { pending = t; return; }
      if (Math.abs(video.currentTime - t) < 0.01) return;
      busy = true;
      video.currentTime = t;
    };
    const seeked = () => {
      busy = false;
      if (pending !== null) { const t = pending; pending = null; seek(t); }
    };
    const errored = () => { busy = false; pending = null; stage.classList.remove('video-ready'); };
    video.addEventListener('seeked', seeked);
    video.addEventListener('error', errored);

    const paint = (p) => {
      bands.forEach((b, i) => {
        const [a, z] = b.range;
        const f = Math.min(0.035, (z - a) / 3);
        const op = (i === 0 ? 1 : smooth(p, a, a + f)) * (i === bands.length - 1 ? 1 : 1 - smooth(p, z - f, z));
        let k = clamp((p - a) / Math.min(0.07, (z - a) * 0.4));
        if (i === 0) k = Math.max(k, loadK);
        if (Math.abs(op - b.op) > 0.004) {
          b.op = op;
          b.el.style.opacity = op.toFixed(3);
          b.el.style.visibility = op > 0.01 ? 'visible' : 'hidden';
        }
        if (Math.abs(k - b.k) > 0.008 || (k === 1 && b.k !== 1)) { b.k = k; b.el.style.setProperty('--k', k.toFixed(3)); }
      });
      shadeRef.current.style.opacity = (1 - smooth(p, 0.3, 0.36)).toFixed(3);
      barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const tick = (now) => {
      const dt = Math.min(100, now - (last || now));
      last = now;
      shown += (target - shown) * (1 - Math.pow(0.84, dt / 16.667));
      if (Math.abs(target - shown) < 0.0005) { shown = target; raf = null; last = 0; }
      else raf = requestAnimationFrame(tick);
      seek(shown * Math.max(0, (video.duration || 0) - 0.05));
      paint(shown);
    };
    const onScroll = () => {
      target = progress();
      if (raf === null && visible) raf = requestAnimationFrame(tick);
    };

    const loadVideo = async () => {
      const res = await fetch(VIDEO_URL, { signal: abort.signal, priority: 'low' });
      if (!res.ok || !res.headers.get('content-type')?.startsWith('video')) return;
      const total = Number(res.headers.get('content-length')) || 0;
      const reader = res.body.getReader();
      const chunks = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        got += value.length;
        if (total) labelRef.current.textContent = `Loading film ${Math.round((got / total) * 100)}%`;
      }
      labelRef.current.textContent = 'Scroll to play';
      url = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
      video.addEventListener('loadeddata', () => {
        stage.classList.add('video-ready');
        seek(progress() * Math.max(0, video.duration - 0.05));
      }, { once: true });
      video.src = url;
      video.load();
    };

    const enable = () => {
      if (on) return;
      on = true;
      if (!started) {
        started = true;
        loadVideo().catch(() => {}); // the still poster carries the page if this fails
        const t0 = performance.now();
        const ramp = (now) => {
          loadK = clamp((now - t0) / 1200);
          paint(shown);
          if (loadK < 1) loadRaf = requestAnimationFrame(ramp);
        };
        loadRaf = requestAnimationFrame(ramp);
      }
      addEventListener('scroll', onScroll, { passive: true });
      bands.forEach((b) => { b.op = -1; b.k = -1; });
      target = shown = progress();
      paint(shown);
      onScroll();
    };
    const disable = () => {
      if (!on) return;
      on = false;
      removeEventListener('scroll', onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      last = 0;
    };

    const queries = GATES.map((q) => matchMedia(q));
    const apply = () => (queries.some((q) => q.matches) ? disable() : enable());
    queries.forEach((q) => q.addEventListener('change', apply));
    apply();

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && on) onScroll(); });
    io.observe(film);

    return () => {
      disable();
      queries.forEach((q) => q.removeEventListener('change', apply));
      io.disconnect();
      cancelAnimationFrame(loadRaf);
      abort.abort();
      video.removeEventListener('seeked', seeked);
      video.removeEventListener('error', errored);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <section id="top" ref={filmRef} className="film" aria-label="Welcome">
      <div ref={stageRef} className="stage bars">
        <img src={POSTER_URL} alt="" className="poster" fetchPriority="high" />
        <video ref={videoRef} muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="scrim" aria-hidden="true" />
        <div ref={shadeRef} className="scrim-left" aria-hidden="true" />
        {BANDS.map((b, i) => {
          const H = i === 0 ? 'h1' : 'h2';
          return (
            <div key={b.title} className={`band ${i === 0 ? 'band-first' : ''} ${b.low ? 'band-low' : ''} ${b.narrow ? 'band-narrow' : ''}`}>
              <div className="wrap">
                <div className={`copy ${b.low ? 'max-w-[760px]' : b.narrow ? 'max-w-[min(360px,26vw)]' : 'max-w-[640px]'}`}>
                  {i === 0 && <p className="kicker mb-5">Skills Training International Center</p>}
                  <H className={`font-display font-semibold leading-[1.02] tracking-tight ${b.low ? 'text-[clamp(2rem,3.2vw,3rem)]' : b.narrow ? 'text-[clamp(1.9rem,3vw,3.2rem)]' : 'text-[clamp(2.7rem,6.4vw,6rem)]'}`}>
                    {b.title.split(' ').map((w, n) => (
                      <span key={n}><span className="w" style={{ '--th': n * 0.07 }}>{w}</span>{' '}</span>
                    ))}
                  </H>
                  <p lang="es" className={`late sub text-xl md:text-2xl ${b.low ? 'mt-2' : 'mt-4'}`}>{b.es}</p>
                  {b.body && <p className={`late max-w-[40ch] text-lg text-ink/90 ${b.low ? 'mt-2' : 'mt-5'}`}>{b.body}</p>}
                  {(b.cta || i === 0) && (
                    <div className={`late flex flex-wrap gap-3 ${b.low ? 'mt-4' : 'mt-8'}`}>
                      <a href="#programs" className="btn btn-primary">Choose your level</a>
                      <a href="#contact" className="btn btn-ghost">Ask us a question</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div className="film-hud absolute inset-x-0 bottom-[6vh] z-10" aria-hidden="true">
          <div className="wrap flex items-center justify-end gap-4 font-mono text-xs uppercase tracking-[.2em] text-muted">
            <span ref={labelRef}>Scroll to play</span>
            <span className="block h-px w-40 bg-white/20"><span ref={barRef} className="block h-px origin-left scale-x-0 bg-sky" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
