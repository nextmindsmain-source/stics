import { useState } from 'react';
import { EMAIL, PHONE, PHONE_HREF } from '../content.js';

const field = 'w-full rounded-xl border border-[#6a74ad] bg-canvas/70 px-4 py-3 text-ink focus:border-sky';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = `Name: ${d.first} ${d.last}\nPhone: ${d.phone}\nEmail: ${d.email}\n\n${d.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('English course question')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const input = (name, label, extra = {}) => (
    <label className="block text-sm font-medium">
      <span className="mb-2 block">{label}</span>
      <input name={name} className={field} {...extra} />
    </label>
  );
  return (
    <section id="contact" className="relative overflow-hidden py-28 lg:py-36">
      <img src="./assets/photos/applause.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-canvas via-deep/80 to-canvas" />
      <div className="wrap relative grid gap-14 lg:grid-cols-2">
        <div>
          <p className="kicker mb-5">The next scene is yours</p>
          <h2 className="h2">Start investing in you today.</h2>
          <p lang="es" className="sub mt-4 text-2xl">Empieza hoy a invertir en ti.</p>
          <p className="mt-6 max-w-[46ch] text-lg text-muted">Questions about the courses or help with enrollment? Call, write or send us a message.</p>
          <p className="mt-8 text-2xl"><a href={PHONE_HREF} className="hover:text-sky">{PHONE}</a></p>
          <p className="mt-2 text-2xl"><a href={`mailto:${EMAIL}`} className="hover:text-sky">{EMAIL}</a></p>
        </div>
        <form onSubmit={submit} className="grid gap-5 rounded-3xl border border-white/10 bg-panel/90 p-6 backdrop-blur sm:grid-cols-2 sm:p-9">
          {input('first', 'First name', { required: true, autoComplete: 'given-name' })}
          {input('last', 'Last name', { autoComplete: 'family-name' })}
          {input('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
          {input('email', 'Email', { type: 'email', required: true, autoComplete: 'email' })}
          <label className="block text-sm font-medium sm:col-span-2">
            <span className="mb-2 block">Message</span>
            <textarea name="message" rows={4} required className={field} />
          </label>
          <button type="submit" className="btn btn-primary sm:col-span-2">Write the email</button>
          <p role="status" className="text-sm text-muted sm:col-span-2">
            {sent ? `Your email app should open with the message ready. Press send there. If nothing opened, write to ${EMAIL}.` : 'This opens your own email app with your message filled in.'}
          </p>
        </form>
      </div>
    </section>
  );
}
