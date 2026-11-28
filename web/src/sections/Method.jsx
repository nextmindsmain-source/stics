import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FEATURES } from '../content.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Method() {
  const root = useRef(null);
  const view = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      view.current.style.overflowX = 'visible';
      const distance = () => Math.max(0, track.current.scrollWidth - view.current.clientWidth);
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      return () => { view.current.style.overflowX = ''; };
    });
  }, { scope: root });

  return (
    <section id="method" ref={root} className="relative flex min-h-screen scroll-mt-0 flex-col justify-center overflow-hidden py-24">
      <div className="wrap">
        <p className="kicker mb-5">The method, scene by scene</p>
        <h2 className="h2">How you learn here.</h2>
      </div>
      <div className="wrap mt-12">
        <div ref={view} className="overflow-x-auto pb-4" tabIndex={0} role="region" aria-label="How you learn, six parts">
          <ol ref={track} className="flex w-max gap-6">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="reel-card overflow-hidden rounded-3xl border border-white/10 bg-panel">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={`./assets/photos/${f.img}`} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-7">
                  <p className="font-mono text-xs tracking-[.2em] text-sky">SCENE {i + 1}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold">{f.title}</h3>
                  <p className="mt-3 text-muted">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
