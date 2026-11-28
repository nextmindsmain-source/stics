import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const ClassroomScene = lazy(() => import('../components/ClassroomScene.jsx'));

const MODES = [
  ['Live coaching', 'Weekly one-on-one sessions on Zoom, with feedback made for you.'],
  ['Community', 'Share experiences and practise speaking with fellow learners.'],
  ['Interactive lessons', 'Hands-on lessons made to keep learning fun and useful.'],
  ['Forums and projects', 'Short projects and forum talks that put new words to work.'],
  ['Tests', 'Check what you know and watch your progress.'],
  ['Your own pace', 'Open the platform any time, from anywhere.'],
];

export default function Classroom() {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const holder = useRef(null);
  useEffect(() => {
    // fetch the 3D library and pictures only as the visitor gets close
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(holder.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="classroom" className="relative overflow-hidden py-28 lg:py-36">
      <div className="wrap">
        <p className="kicker mb-5">The live classroom, in 3D</p>
        <h2 className="h2 max-w-[18ch]">Step inside the live classroom.</h2>
        <p className="mt-6 max-w-[52ch] text-lg text-muted">Tap a screen or a button to see what happens there. With a mouse, you can also look around the room.</p>
        <div ref={holder} className="h-[52vh] min-h-[360px] lg:h-[640px]">
          {near && (
            <Suspense fallback={null}>
              <ClassroomScene active={active} onPick={(i) => setActive(i % MODES.length)} />
            </Suspense>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {MODES.map(([name], i) => (
            <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`btn text-sm ${i === active ? 'btn-primary' : 'btn-ghost'}`}>{name}</button>
          ))}
        </div>
        <p aria-live="polite" className="mx-auto mt-6 max-w-[48ch] text-center font-display text-2xl">{MODES[active][1]}</p>
      </div>
    </section>
  );
}
