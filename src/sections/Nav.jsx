import { useEffect, useState } from 'react';
import { NAV } from '../content.js';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? 'bg-canvas/85 backdrop-blur-md' : ''}`}>
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-4">
        <a href="#top" className="rounded-xl bg-white px-3 py-2">
          <img src="./assets/brand/stic-logo.png" alt="Skills Training International Center" width="494" height="110" className="h-8 w-auto sm:h-10" />
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} className="text-ink/85 transition-colors hover:text-sky">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#programs" className="btn btn-primary hidden text-sm sm:inline-flex">Choose your level</a>
          <button type="button" className="btn btn-ghost text-sm lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="menu" className="wrap pb-6 lg:hidden">
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)} className="block border-t border-white/10 py-4 text-lg">{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
