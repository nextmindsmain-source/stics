import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import BlurText from '../components/bits/BlurText.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-par]').forEach((el) => {
        gsap.fromTo(el, { y: Number(el.dataset.par) }, { y: -Number(el.dataset.par), ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section id="about" ref={root} className="wrap relative py-28 lg:py-40">
      <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="kicker mb-5">Welcome to STIC</p>
          <h2 className="sr-only">English opens the door to the world.</h2>
          <div aria-hidden="true">
            <BlurText text="English opens the door to the world." delay={90} className="h2 flex flex-wrap" />
          </div>
          <p className="mt-8 max-w-[58ch] text-lg text-muted">
            We help Spanish speakers use English at work, while travelling, in study and in daily life. You learn through practical lessons, cultural immersion and one-on-one coaching, with a platform open day and night.
          </p>
          <figure className="mt-10 border-l-2 border-gold pl-6">
            <blockquote className="font-display text-2xl italic leading-snug">“In every English Training Course I teach, I learn from each student as well. Learning is always a two-way process.”</blockquote>
            <figcaption className="kicker mt-4">Our commitment</figcaption>
          </figure>
          <div className="mt-10 flex items-center gap-5 rounded-2xl border border-white/10 bg-panel/70 p-5">
            <img src="./assets/brand/cgedi.jpg" alt="Canadian Global Education and Development Institute logo" className="h-20 w-20 shrink-0 rounded-xl bg-white object-contain p-1" loading="lazy" />
            <p className="text-sm text-muted"><strong className="block text-base text-ink">Certification partner</strong>The Canadian Global Education and Development Institute (CGEDI).</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {[['portrait-1.png', 'A smiling student learning on a laptop'], ['portrait-4.png', 'A group of friends taking a photo together'], ['team-talk.webp', 'Adults talking in a bright classroom'], ['online-learner.png', 'A learner in a headset during an online lesson']].map(([src, alt], i) => (
            <div key={src} data-par={i % 2 ? 70 : 25} className={`overflow-hidden rounded-3xl ${i % 2 ? 'lg:mt-14' : ''}`}>
              <img src={`./assets/photos/${src}`} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
