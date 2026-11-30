import { lazy, Suspense, useEffect, useState } from 'react';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Classroom from './sections/Classroom.jsx';
import About from './sections/About.jsx';
import Subtitles from './sections/Subtitles.jsx';
import Method from './sections/Method.jsx';
import Programs from './sections/Programs.jsx';
import Faq from './sections/Faq.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';
import ScrollVelocity from './components/bits/ScrollVelocity.jsx';

const Atmosphere = lazy(() => import('./components/Atmosphere.jsx'));

// the drifting 3D dust is for larger screens only, so phones never download it for this
function useDust() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const m = matchMedia('(min-width: 721px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setOn(m.matches);
    sync();
    m.addEventListener('change', sync);
    return () => m.removeEventListener('change', sync);
  }, []);
  return on;
}

export default function App() {
  const dust = useDust();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-primary">Skip to content</a>
      {dust && <Suspense fallback={null}><Atmosphere /></Suspense>}
      <Nav />
      <main id="main" tabIndex={-1} className="relative">
        <Hero />
        <div className="slides-static wrap gap-8 pb-16">
          {[['slide-2.jpg', 'Interactive lessons with real people.', 'A teacher and classmates on floating video screens'], ['slide-3.jpg', 'Raise your hand. Speak up.', 'A learner raises a hand while the class applauds']].map(([src, title, alt]) => (
            <figure key={src}>
              <img src={`./assets/class/${src}`} alt={alt} loading="lazy" className="w-full rounded-2xl" />
              <figcaption className="mt-3 font-display text-2xl">{title}</figcaption>
            </figure>
          ))}
        </div>
        <div aria-hidden="true" className="border-y border-white/10 bg-deep/60 py-5">
          <ScrollVelocity texts={['Speak · Listen · Read · Write · Habla · Escucha · Lee · Escribe ·']} velocity={40} className="px-4 font-display text-3xl italic text-muted md:text-4xl" />
        </div>
        <Classroom />
        <About />
        <Subtitles />
        <Method />
        <Programs />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
