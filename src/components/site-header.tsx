import Link from 'next/link';

import { SignOutButton } from '@/components/sign-out-button';
import { currentSession } from '@/lib/auth';
import { hasShell, site } from '@/lib/site';

const link =
  'rounded-md px-3 py-2 text-sm tracking-wide text-stone-200 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';

// The header every route shares (rendered by layout.tsx): edit the links in `src/lib/site.ts`, restyle it here.
// Fixed and translucent so the landing's full-bleed photo runs under it.
export async function SiteHeader() {
  if (!hasShell()) return null;
  const session = site.accounts ? await currentSession({ admin: false }) : null;
  const links = session ? [...site.nav, ...site.appNav] : site.nav;
  const items = (
    <>
      {links.map((l) => (
        <Link className={link} href={l.href} key={l.href}>
          {l.label}
        </Link>
      ))}
      {!site.accounts ? (
        <Link
          className="rounded-full border border-brand/60 px-4 py-2 text-center text-sm tracking-wide text-brand transition-colors hover:bg-brand hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 md:ml-2"
          href="/#visita"
        >
          Cómo llegar
        </Link>
      ) : session ? (
        <SignOutButton className={`${link} text-left`} />
      ) : (
        <>
          <Link className={link} href="/login">
            Entrar
          </Link>
          <Link
            className="rounded-full bg-brand px-4 py-2 text-center text-sm font-medium text-stone-950 transition-colors hover:opacity-90"
            href="/register"
          >
            Crear cuenta
          </Link>
        </>
      )}
    </>
  );
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-stone-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          className="flex min-w-0 items-center gap-2.5 font-display text-2xl font-light tracking-wide text-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          href="/"
        >
          {site.logo ? <img alt="" className="h-9 w-auto" src={site.logo} /> : null}
          <span className="truncate">
            Café <em className="text-brand">el Callejón</em>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">{items}</nav>
        <details className="group relative md:hidden">
          <summary
            aria-label="Menú"
            className="cursor-pointer list-none rounded-md p-2 text-stone-100 transition-colors hover:text-brand [&::-webkit-details-marker]:hidden"
          >
            <svg aria-hidden className="size-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M4 8h16M4 16h16" strokeLinecap="round" />
            </svg>
          </summary>
          <nav className="absolute right-0 mt-3 grid w-60 gap-1 rounded-2xl border border-white/10 bg-stone-950/95 p-3 shadow-2xl backdrop-blur-md">
            {items}
          </nav>
        </details>
      </div>
    </header>
  );
}
