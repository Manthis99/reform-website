import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Download,
  Eye,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const featureTabs = [
  {
    id: 'pulse',
    label: 'Daily pulse',
    eyebrow: 'A 30-second check-in',
    title: 'Notice the moment before it takes over.',
    description:
      'A few quick prompts help you name the urge, your mood, your context, and what you need—without turning recovery into another full-time job.',
    bullets: ['Three brief pulses across the day', 'Neutral reminders, never punishment', 'Easy to return after a missed check-in'],
  },
  {
    id: 'patterns',
    label: 'Pattern insights',
    eyebrow: 'Signals, not verdicts',
    title: 'See what may be shaping the loop.',
    description:
      'Connect sleep gaps, triggers, context, and protective actions over time. Reform reflects useful hypotheses back without diagnosing or predicting you.',
    bullets: ['See context alongside urges', 'Spot what helped—not only what went wrong', 'Keep patterns revisable as life changes'],
  },
  {
    id: 'action',
    label: 'Next actions',
    eyebrow: 'Support in the high-risk moment',
    title: 'Turn insight into one workable move.',
    description:
      'Use a brief CBT- or ACT-informed exercise to pause, make room for discomfort, change the context, and move in the direction you chose.',
    bullets: ['Choose a plan before the urge peaks', 'Keep actions concrete and small', 'Return without resetting your progress'],
  },
];

const faqs = [
  {
    question: 'Is Reform a blocker or surveillance app?',
    answer:
      'No. Optional friction tools may come later, but the core experience is reflection, practical skills, and support in the moment. Reform is designed to build agency—not watch over you.',
  },
  {
    question: 'Will Reform diagnose me?',
    answer:
      'No. Reform is a self-management tool, not a diagnostic instrument. One score, streak, or pattern is never treated as a clinical verdict.',
  },
  {
    question: 'What happens if I lapse?',
    answer:
      'You return. Reform helps you understand what happened before, during, and after the moment, then choose one workable next step without wiping away every sign of progress.',
  },
  {
    question: 'Is Reform faith-based?',
    answer:
      'Faith and values reflection can be part of your experience, but only if you choose it. Reform supports user-led goals without treating moral conflict alone as proof of addiction.',
  },
  {
    question: 'Does Reform replace therapy?',
    answer:
      'No. Reform is CBT- and ACT-informed support, not therapy or emergency care. It should sit alongside professional help when that is what you need.',
  },
];

function PrimaryButton({ href = '#early-access', children }) {
  return (
    <a href={href} className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-xs font-bold uppercase tracking-[0.15em] text-parchment shadow-[0_12px_32px_rgba(38,39,38,0.18)] transition-all hover:-translate-y-0.5 hover:bg-forest">
      {children}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function PhoneFrame({ className = '' }) {
  return (
    <figure className={`relative overflow-hidden rounded-[2.6rem] border-[7px] border-[#1B1C1B] bg-[#30312f] shadow-[0_35px_80px_rgba(28,30,28,0.28)] ${className}`}>
      <span className="absolute left-1/2 top-2.5 z-10 h-4 w-[31%] -translate-x-1/2 rounded-full bg-[#141514]" />
      <img src="/images/reform/dashboard.png" alt="Reform dashboard showing three short daily pulse check-ins" className="block h-auto w-full" />
      <span className="pointer-events-none absolute inset-0 rounded-[2.1rem] border border-white/10" />
    </figure>
  );
}

function PulsePreview() {
  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-[#30312f] p-5 text-parchment shadow-2xl sm:p-8">
      <div className="flex items-center justify-between border-b border-parchment/10 pb-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-gold">Your day</p>
          <h3 className="mt-2 font-serif text-3xl">2 of 3 pulses</h3>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
          <Activity size={22} />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 items-center gap-4 py-8 text-center">
        {[
          ['9AM', true],
          ['12PM', true],
          ['5PM', false],
        ].map(([time, done]) => (
          <div key={time}>
            <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full border ${done ? 'border-gold bg-gold/20' : 'border-parchment/25'}`}>
              {done ? <Check size={18} className="text-gold" /> : <span className="h-2 w-2 rounded-full bg-parchment/35" />}
            </span>
            <p className="mt-3 text-xs text-parchment/45">{time}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-parchment/10 bg-white/[0.03] p-4">
        <p className="text-sm font-semibold">Next: Pulse 3</p>
        <p className="mt-1 text-xs text-parchment/45">About 30 seconds</p>
      </div>
      <button type="button" tabIndex="-1" className="mt-4 rounded-full bg-gold py-4 text-sm font-bold text-charcoal">Log pulse 3</button>
    </div>
  );
}

function PatternPreview() {
  const bars = [38, 54, 45, 72, 63, 88, 51, 68, 43, 77, 58, 83];
  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-[#30312f] p-5 text-parchment shadow-2xl sm:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-gold">This week</p>
          <h3 className="mt-2 font-serif text-3xl">A pattern is forming</h3>
        </div>
        <Eye className="text-gold" size={23} />
      </div>
      <div className="mt-10 flex h-44 items-end gap-2 rounded-2xl border border-parchment/10 bg-black/10 p-5">
        {bars.map((height, index) => (
          <span key={index} style={{ height: `${height}%` }} className={`flex-1 rounded-full ${index === 5 || index === 9 ? 'bg-[#C26D59]' : 'bg-gold/70'}`} />
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-parchment/10 p-4">
          <p className="text-[10px] uppercase tracking-[0.14em] text-parchment/40">Possible signal</p>
          <p className="mt-2 text-sm">Short sleep + isolation</p>
        </div>
        <div className="rounded-2xl border border-parchment/10 p-4">
          <p className="text-[10px] uppercase tracking-[0.14em] text-parchment/40">What helped</p>
          <p className="mt-2 text-sm">Changing the room</p>
        </div>
      </div>
    </div>
  );
}

function ActionPreview() {
  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-[#30312f] p-5 text-parchment shadow-2xl sm:p-8">
      <div className="flex items-center justify-between border-b border-parchment/10 pb-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-gold">Your next move</p>
          <h3 className="mt-2 font-serif text-3xl">Make the moment smaller</h3>
        </div>
        <Sparkles className="text-gold" size={22} />
      </div>
      <div className="my-6 space-y-3">
        {[
          ['1', 'Put both feet on the floor'],
          ['2', 'Name the urge without arguing with it'],
          ['3', 'Step outside for five minutes'],
        ].map(([number, label]) => (
          <div key={number} className="flex items-center gap-4 rounded-2xl border border-parchment/10 bg-white/[0.03] p-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 font-serif text-lg text-gold">{number}</span>
            <p className="text-sm">{label}</p>
          </div>
        ))}
      </div>
      <button type="button" tabIndex="-1" className="mt-auto rounded-full bg-gold py-4 text-sm font-bold text-charcoal">Start the 5-minute plan</button>
    </div>
  );
}

function FeaturePreview({ activeId }) {
  if (activeId === 'patterns') return <PatternPreview />;
  if (activeId === 'action') return <ActionPreview />;
  return <PulsePreview />;
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-[#EBE9E1] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Before you decide</p>
          <h2 className="mt-5 max-w-xl font-serif text-5xl leading-[0.98] tracking-tight md:text-6xl">Clear answers. No fine-print promises.</h2>
        </div>
        <div className="border-t border-charcoal/15">
          {faqs.map((faq, index) => (
            <article key={faq.question} className="border-b border-charcoal/15">
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === index}>
                <span className="font-semibold">{faq.question}</span>
                <ChevronDown size={20} className={`shrink-0 transition-transform ${open === index ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ${open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-7 text-sm leading-7 text-charcoal/65">{faq.answer}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Waitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <section id="early-access" className="relative overflow-hidden bg-[#DDEBE5] px-5 py-24 md:px-8 md:py-32">
      <div className="absolute -left-28 top-8 h-72 w-72 rounded-full bg-gold/45 blur-[90px]" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#B9C6E8]/35 blur-[100px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Early access</p>
        <h2 className="mt-5 font-serif text-6xl leading-[0.9] tracking-tight md:text-8xl">
          Quit porn<br /><span className="italic text-moss">for good.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-charcoal/65">
          Join the early-access list and help shape a private, practical way to understand the pattern and choose what comes next.
        </p>

        <div className="mx-auto mt-10 max-w-2xl">
          {status === 'success' ? (
            <div className="flex items-center justify-center gap-4 rounded-[2rem] border border-charcoal/10 bg-parchment/75 p-7 text-left shadow-soft" role="status">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-charcoal text-gold"><Check size={21} /></span>
              <div>
                <p className="font-serif text-2xl">You raised your hand.</p>
                <p className="mt-1 text-sm text-charcoal/55">This preview is ready to connect to your real waitlist service.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="rounded-[2rem] border border-charcoal/10 bg-parchment/80 p-3 shadow-soft backdrop-blur-sm">
              <label htmlFor="email" className="sr-only">Email address</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  aria-invalid={status === 'error'}
                  aria-describedby="email-error preview-note"
                  className="min-h-14 min-w-0 flex-1 rounded-full bg-transparent px-5 text-sm outline-none placeholder:text-charcoal/35 focus:bg-white/50"
                />
                <button type="submit" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-xs font-bold uppercase tracking-[0.15em] text-parchment transition-all hover:bg-forest">
                  Join early access <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <p id="email-error" className="min-h-5 px-5 pt-2 text-left text-xs text-clay" aria-live="polite">
                {status === 'error' ? 'Enter a valid email address.' : ''}
              </p>
            </form>
          )}
          <p id="preview-note" className="mt-4 text-xs text-charcoal/40">
            Prototype note: this preview does not transmit or store your address yet.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [activeFeature, setActiveFeature] = useState(featureTabs[0].id);
  const currentFeature = featureTabs.find((feature) => feature.id === activeFeature) ?? featureTabs[0];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_38%,rgba(243,241,174,0.72),transparent_33%),radial-gradient(circle_at_82%_26%,rgba(185,198,232,0.6),transparent_31%),linear-gradient(135deg,#F3F1DB_0%,#EEF2EB_55%,#E7EEF2_100%)] px-5 pb-0 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-moss">Private, evidence-informed support</p>
          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-6xl leading-[0.88] tracking-tight text-charcoal sm:text-7xl md:text-[7.4rem]">
            Quit porn<br /><span className="italic text-moss">for good.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-charcoal/65 md:text-xl">
            Reform helps you understand what keeps pulling you back, navigate the high-risk moment, and choose what comes next—without shame or surveillance.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton>Join early access</PrimaryButton>
            <a href="#learn-more" className="inline-flex min-h-14 items-center justify-center rounded-full border border-charcoal/25 px-7 text-xs font-bold uppercase tracking-[0.15em] text-charcoal transition-all hover:-translate-y-0.5 hover:border-charcoal">
              Learn more
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-16 h-[570px] max-w-6xl overflow-hidden rounded-t-[3rem] border border-charcoal/10 border-b-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.72),rgba(221,235,229,0.72))] px-5 pt-9 shadow-[0_35px_100px_rgba(38,39,38,0.16)] sm:h-[650px] md:px-10">
          <div className="mx-auto mb-6 flex max-w-4xl items-center justify-between rounded-full border border-charcoal/10 bg-white/65 px-5 py-3 text-xs text-charcoal/50 backdrop-blur-sm">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold" /> Today’s rhythm</span>
            <span className="hidden sm:block">Private preview · Your data stays yours</span>
          </div>

          <div className="relative mx-auto h-full max-w-4xl">
            <div className="absolute left-0 top-20 hidden w-[31%] rounded-[1.7rem] border border-charcoal/10 bg-parchment/90 p-5 shadow-soft md:block">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/35"><Clock3 size={19} /></span>
                <div><p className="text-xs font-bold">30-second pulse</p><p className="mt-1 text-[10px] text-charcoal/45">Small enough for real life</p></div>
              </div>
              <div className="mt-5 space-y-2">
                {[72, 46, 58].map((width, index) => <span key={index} style={{ width: `${width}%` }} className="block h-2 rounded-full bg-charcoal/10" />)}
              </div>
            </div>

            <PhoneFrame className="absolute left-1/2 top-0 w-[265px] -translate-x-1/2 sm:w-[310px]" />

            <div className="absolute right-0 top-36 hidden w-[32%] rounded-[1.7rem] border border-charcoal/10 bg-charcoal p-5 text-parchment shadow-soft md:block">
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold">Possible signal</p>
              <p className="mt-3 font-serif text-2xl">Late nights are showing up earlier.</p>
              <div className="mt-5 flex h-16 items-end gap-1.5">
                {[35, 48, 43, 67, 55, 82, 61, 72].map((height, index) => <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-full bg-gold/65" />)}
              </div>
            </div>

            <div className="absolute bottom-24 right-[5%] hidden w-[30%] rounded-[1.5rem] border border-charcoal/10 bg-parchment/95 p-4 shadow-soft sm:block">
              <p className="text-[10px] uppercase tracking-[0.14em] text-moss">Next move saved</p>
              <p className="mt-2 text-sm font-semibold">Step outside for 5 minutes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-parchment px-5 md:px-8">
        <div className="mx-auto grid max-w-5xl md:grid-cols-3">
          {[
            [LockKeyhole, 'Private by design', 'No accountability surveillance'],
            [BookOpen, 'CBT + ACT informed', 'Practical skills, careful claims'],
            [HeartHandshake, 'Built for the return', 'No shame-based resets'],
          ].map(([Icon, title, body], index) => (
            <div key={title} className={`flex items-center gap-4 py-7 md:px-8 ${index > 0 ? 'border-t border-charcoal/10 md:border-l md:border-t-0' : ''}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/35 text-charcoal"><Icon size={20} /></span>
              <div><p className="text-sm font-bold">{title}</p><p className="mt-1 text-xs text-charcoal/45">{body}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="learn-more" className="px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">The loop starts earlier than it feels</p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">Willpower is not a plan for a high-risk moment.</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-charcoal/65">
              The behavior is often the last step in a longer chain: a short night, an empty room, stress, boredom, or a cue you barely noticed.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-charcoal/65">
              Reform helps you see that chain sooner, so you can respond with more choice and less shame.
            </p>
            <a href="#features" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-moss">
              See how Reform works <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="rounded-[3rem] bg-charcoal p-6 text-parchment shadow-[0_35px_90px_rgba(38,39,38,0.18)] sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.18em] text-gold">A hard moment can begin with</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                ['Short sleep', '6h 10m'],
                ['Isolation', 'Alone'],
                ['Stress', 'High'],
                ['Avoidance', 'Building'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-parchment/10 bg-white/[0.03] p-5">
                  <p className="text-xs text-parchment/40">{label}</p>
                  <p className="mt-3 font-serif text-2xl">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-gold p-5 text-charcoal">
              <p className="text-xs font-bold uppercase tracking-[0.13em]">One workable response</p>
              <p className="mt-2 font-serif text-2xl">Change the room before you change your mind.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#EBE9E1] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">One app, three useful moments</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">Support before, during, and after the urge.</h2>
          </div>

          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2" role="tablist" aria-label="Explore Reform features">
            {featureTabs.map((feature) => (
              <button
                key={feature.id}
                type="button"
                role="tab"
                aria-selected={activeFeature === feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all ${
                  activeFeature === feature.id ? 'border-charcoal bg-charcoal text-parchment' : 'border-charcoal/15 bg-parchment/55 text-charcoal/60 hover:border-charcoal/35 hover:text-charcoal'
                }`}
              >
                {feature.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid overflow-hidden rounded-[3rem] border border-charcoal/10 bg-parchment shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center p-7 sm:p-11 lg:p-16">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">{currentFeature.eyebrow}</p>
              <h3 className="mt-5 font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl">{currentFeature.title}</h3>
              <p className="mt-6 leading-7 text-charcoal/60">{currentFeature.description}</p>
              <ul className="mt-7 space-y-4">
                {currentFeature.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-charcoal/70">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/50"><Check size={12} /></span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-h-[520px] bg-[linear-gradient(145deg,#DDEBE5,#E8E7D7)] p-5 sm:p-9">
              <FeaturePreview activeId={activeFeature} />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-charcoal px-5 py-24 text-parchment md:px-8 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[620px]">
            <PhoneFrame className="absolute left-[8%] top-0 w-[260px] -rotate-3 sm:left-[18%] sm:w-[300px]" />
            <div className="absolute right-0 top-24 w-[56%] rounded-[2rem] border border-parchment/10 bg-[#373936] p-5 shadow-2xl sm:right-[4%] sm:w-[48%] sm:p-7">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.16em] text-gold">Your rhythm</p>
                <Activity size={18} className="text-gold" />
              </div>
              <div className="mt-6 space-y-3">
                {['Late-night cue', 'Short sleep', 'Isolation'].map((label, index) => (
                  <div key={label} className="flex items-center justify-between rounded-xl border border-parchment/10 px-4 py-3">
                    <span className="text-xs text-parchment/55">{label}</span>
                    <span className={`h-2 w-12 rounded-full ${index === 0 ? 'bg-clay' : 'bg-gold/50'}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute bottom-16 right-[2%] w-[60%] rounded-[1.7rem] bg-gold p-5 text-charcoal shadow-2xl sm:w-[48%]">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em]">Return plan</p>
              <p className="mt-2 font-serif text-2xl">No punishment. One next step.</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Mobile app + your own data</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">A private guide that fits the day you actually have.</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-parchment/55">
              Reform is designed for quick moments, not endless sessions. Check in, understand what is gathering, choose a response, and return to your life.
            </p>

            <div className="mt-9 space-y-4">
              {[
                [Bell, 'Neutral reminders', 'Useful prompts without guilt, alarms, or streak pressure.'],
                [Download, 'Data you can take with you', 'Export your history instead of locking it inside the app.'],
                [ShieldCheck, 'Clear boundaries', 'No diagnosis, no autonomous treatment decisions, and no hidden clinical claims.'],
              ].map(([Icon, title, body]) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-parchment/10 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold"><Icon size={20} /></span>
                  <div><p className="font-semibold">{title}</p><p className="mt-1 text-sm leading-6 text-parchment/45">{body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">A plan you can remember under pressure</p>
              <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">Pulse. Notice. Choose.</h2>
            </div>
            <p className="max-w-lg text-lg leading-8 text-charcoal/60">Change does not require a perfect day. It requires one workable response at a time.</p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              ['01', Activity, 'Pulse', 'Name the urge, mood, context, and what is happening right now.'],
              ['02', Eye, 'Notice', 'See the chain more clearly and identify what may be shaping it.'],
              ['03', Sparkles, 'Choose', 'Take one small action in the direction you already decided matters.'],
            ].map(([number, Icon, title, body]) => (
              <article key={number} className="rounded-[2rem] border border-charcoal/10 bg-[#EBE9E1] p-7 transition-transform hover:-translate-y-1 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-charcoal/35">{number}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/40"><Icon size={21} /></span>
                </div>
                <h3 className="mt-14 font-serif text-4xl">{title}</h3>
                <p className="mt-4 leading-7 text-charcoal/60">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="evidence" className="bg-[#DDEBE5] px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss">Evidence, carefully held</p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">Informed by research. Honest about what is still unknown.</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-charcoal/60">
              Reform draws on cognitive behavioral therapy, acceptance and commitment therapy, behavior-chain work, and momentary check-ins.
            </p>
            <a href="/research" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-moss">
              Read the full research plan
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[2rem] bg-parchment p-7 shadow-soft">
              <BookOpen size={23} className="text-moss" />
              <h3 className="mt-10 font-serif text-3xl">Mechanisms over hype</h3>
              <p className="mt-4 text-sm leading-7 text-charcoal/60">Notice the urge. Make room for discomfort. Choose one workable action.</p>
            </article>
            <article className="rounded-[2rem] bg-parchment p-7 shadow-soft">
              <ShieldCheck size={23} className="text-moss" />
              <h3 className="mt-10 font-serif text-3xl">Support, not a verdict</h3>
              <p className="mt-4 text-sm leading-7 text-charcoal/60">One pattern, score, or streak should never become a diagnosis.</p>
            </article>
            <article className="rounded-[2rem] bg-charcoal p-7 text-parchment shadow-soft sm:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Important boundary</p>
              <p className="mt-5 font-serif text-3xl leading-tight">
                Research supports the direction of these tools. It does not yet prove Reform is an effective treatment.
              </p>
              <p className="mt-5 text-sm leading-7 text-parchment/50">Reform will not replace therapy or emergency support.</p>
            </article>
          </div>
        </div>
      </section>

      <FAQ />
      <Waitlist />
    </div>
  );
}
