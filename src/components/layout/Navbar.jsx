import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/research', label: 'Research' },
  { href: '/#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-charcoal/10 bg-parchment/95 backdrop-blur-xl">
      <div className="border-b border-charcoal/10 bg-[#DDEBE5] px-5 py-2.5 text-center text-[11px] font-semibold tracking-wide text-charcoal sm:text-xs">
        <a href="/#early-access" className="group inline-flex items-center gap-2 transition-opacity hover:opacity-70">
          Reform is opening a small early-access cohort
          <span className="inline-flex items-center gap-1 border-b border-charcoal/35">
            Join the list <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </a>
      </div>

      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="/" onClick={closeMenu} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-charcoal text-gold shadow-sm">
            <svg viewBox="0 0 34 34" className="h-6 w-6 fill-none stroke-current" aria-hidden="true">
              <path d="M7.5 25.5c5-1.2 7.1-4.7 7.5-10.4.2-3.2 1.1-5.5 2.8-6.9 4.9 2.8 7.5 6.5 7.5 10.7 0 5.2-3.8 8.8-8.8 8.8-3.5 0-6.4-1.6-9-2.2Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16.4 27.4c-2.7-3.9-2.7-8 .1-12.2" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif text-2xl tracking-tight">Reform</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-charcoal/65 transition-colors hover:text-charcoal">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="/#learn-more" className="rounded-full px-4 py-2 text-sm font-semibold text-charcoal/65 transition-colors hover:text-charcoal">
            Learn more
          </a>
          <a href="/#early-access" className="rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-parchment transition-all hover:-translate-y-0.5 hover:bg-forest">
            Join early access
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 text-charcoal md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-charcoal/10 bg-parchment px-5 py-6 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-xl flex-col gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="rounded-xl px-4 py-3 font-serif text-2xl transition-colors hover:bg-charcoal/5">
                {link.label}
              </a>
            ))}
            <div className="my-3 h-px bg-charcoal/10" />
            <a href="/#early-access" onClick={closeMenu} className="rounded-full bg-charcoal px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-parchment">
              Join early access
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
