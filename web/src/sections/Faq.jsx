import { FAQ } from '../content.js';

export default function Faq() {
  return (
    <section id="faq" className="relative border-t border-white/10 py-28 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="kicker mb-5">Before you enroll</p>
          <h2 className="h2">Got questions? We have answers.</h2>
          <div className="mt-10 overflow-hidden rounded-3xl">
            <img src="./assets/photos/study-pair.webp" alt="Two learners studying together at a laptop" loading="lazy" className="kenburns aspect-[3/2] w-full object-cover" />
          </div>
        </div>
        <div className="divide-y divide-white/10 self-start border-y border-white/10">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-3xl text-sky transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
