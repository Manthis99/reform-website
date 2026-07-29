import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal px-5 pb-8 pt-20 text-parchment md:px-8 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 border-b border-parchment/10 pb-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <a href="/" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-charcoal">
                <svg viewBox="0 0 34 34" className="h-7 w-7 fill-none stroke-current" aria-hidden="true">
                  <path d="M7.5 25.5c5-1.2 7.1-4.7 7.5-10.4.2-3.2 1.1-5.5 2.8-6.9 4.9 2.8 7.5 6.5 7.5 10.7 0 5.2-3.8 8.8-8.8 8.8-3.5 0-6.4-1.6-9-2.2Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16.4 27.4c-2.7-3.9-2.7-8 .1-12.2" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-serif text-3xl">Reform</span>
            </a>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-parchment/55">
              Private, evidence-informed support for understanding pornography-use patterns and choosing what comes next.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div className="flex flex-col gap-4 text-sm text-parchment/55">
              <span className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-gold">Explore</span>
              <a href="/#features" className="transition-colors hover:text-parchment">Features</a>
              <a href="/#how-it-works" className="transition-colors hover:text-parchment">How it works</a>
              <a href="/research" className="transition-colors hover:text-parchment">Research</a>
              <a href="/#faq" className="transition-colors hover:text-parchment">FAQ</a>
            </div>
            <div className="flex flex-col gap-4 text-sm text-parchment/55">
              <span className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-gold">Important</span>
              <a href="/research" className="inline-flex items-center gap-1 transition-colors hover:text-parchment">Not a diagnosis <ArrowUpRight size={13} /></a>
              <a href="/research" className="inline-flex items-center gap-1 transition-colors hover:text-parchment">Evidence boundaries <ArrowUpRight size={13} /></a>
              <a href="/#early-access" className="inline-flex items-center gap-1 transition-colors hover:text-parchment">Privacy-first preview <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-parchment/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Reform.</p>
          <p>CBT + ACT informed · Built without shame-based streaks</p>
        </div>
      </div>
    </footer>
  );
}
