import { EMAIL, NAV, PHONE, PHONE_HREF } from '../content.js';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-canvas py-14">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2"><img src="./assets/brand/stic-logo.png" alt="Skills Training International Center" className="h-10 w-auto" loading="lazy" /></span>
          <p className="mt-4 max-w-[34ch] text-sm text-muted">English training for Spanish speakers, with certification in partnership with CGEDI.</p>
        </div>
        <ul className="space-y-2 text-sm">
          {NAV.map(([l, h]) => <li key={h}><a href={h} className="text-muted hover:text-sky">{l}</a></li>)}
        </ul>
        <ul className="space-y-2 text-sm text-muted">
          <li><a href={PHONE_HREF} className="hover:text-sky">{PHONE}</a></li>
          <li><a href={`mailto:${EMAIL}`} className="hover:text-sky">{EMAIL}</a></li>
          <li><a href="https://stic.center/stic-center-blog/" className="hover:text-sky">Blog</a></li>
          <li><a href="https://stic.center/es/" className="hover:text-sky" lang="es">Sitio en español</a></li>
        </ul>
      </div>
      <p className="wrap mt-10 text-xs text-muted">© {new Date().getFullYear()} Skills Training International Center. The opening film and the classroom screens are AI generated.</p>
    </footer>
  );
}
