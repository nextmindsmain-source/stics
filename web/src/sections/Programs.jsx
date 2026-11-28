import SpotlightCard from '../components/bits/SpotlightCard.jsx';
import Magnet from '../components/bits/Magnet.jsx';
import { PROGRAMS } from '../content.js';

export default function Programs() {
  return (
    <section id="programs" className="wrap relative py-28 lg:py-40">
      <p className="kicker mb-5">English Training Program, in partnership with CGEDI</p>
      <h2 className="h2 max-w-[16ch]">Pick the level where your story starts.</h2>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PROGRAMS.map((p) => (
          <SpotlightCard key={p.level} spotlightColor="#51ade5" intensity={0.22} spotlightSize={320} className="flex flex-col border border-white/10 !p-8" style={{ '--spotlight-card-surface': '#10173f' }}>
            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <span className="font-display text-7xl font-semibold text-sky">{p.level}</span>
                <span className="kicker">{p.who}</span>
              </div>
              <h3 className="mt-6 font-display text-3xl">{p.name}</h3>
              <p className="mt-3 text-muted">{p.text}</p>
              <p className="mt-8 border-t border-white/10 pt-6">
                <span className="font-display text-4xl">$165</span> <span className="text-muted">a month for {p.months} months</span>
              </p>
              <p className="mt-1 text-sm text-muted">With coaching. ${165 * p.months} in total.</p>
              <div className="mt-8">
                <Magnet padding={50} magnetStrength={5} wrapperClassName="block" innerClassName="block">
                  <a href={p.href} className="btn btn-primary w-full">Sign up for {p.level}</a>
                </Magnet>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
      <p className="mt-8 text-muted">Not sure which level is yours? <a href="#contact" className="text-sky underline underline-offset-4">Ask us and we will help you choose.</a></p>
    </section>
  );
}
