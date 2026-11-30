import Link from 'next/link';

import { hasShell, site } from '@/lib/site';

// The footer every route shares (rendered by layout.tsx).
export function SiteFooter() {
  if (!hasShell()) return null;
  return (
    <footer className="border-t border-white/10 bg-stone-950 py-12 text-sm text-stone-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="min-w-0">
          {site.logo ? <img alt="" className="mb-3 h-9 w-auto" src={site.logo} /> : null}
          <p className="font-display text-3xl font-light text-stone-50">
            Café <em className="text-brand">el Callejón</em>
          </p>
          <p className="mt-3 max-w-xs leading-6">Café de tostador local y repostería casera, a la vuelta de tu casa.</p>
        </div>
        <div>
          <p className="font-medium text-stone-200">Horario</p>
          <ul className="mt-3 space-y-1.5">
            <li>Lunes a viernes: 7:00 a 20:00</li>
            <li>Sábados: 8:00 a 15:00</li>
            <li>Domingos: cerrado</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-stone-200">Visítanos</p>
          <ul className="mt-3 space-y-1.5">
            <li>Calle Mayor, 12 (dirección de ejemplo)</li>
            <li>Tel. 910 00 00 00 (ejemplo)</li>
            <li>
              <Link
                className="text-brand underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                href="/#carta"
              >
                Ver la carta
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs sm:px-6">
        © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
