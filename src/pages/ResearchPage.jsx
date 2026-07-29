import {
  ArrowRight,
  ArrowUpRight,
  Beaker,
  BookOpenCheck,
  BrainCircuit,
  Check,
  ClipboardCheck,
  Compass,
  FileSearch,
  HeartHandshake,
  LockKeyhole,
  Microscope,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from 'lucide-react';

const evidenceFoundations = [
  {
    number: '01',
    label: 'Direct intervention research',
    title: 'CBT and ACT give us a credible starting point—not a finished answer.',
    body:
      'Small trials and a preregistered systematic review suggest that cognitive-behavioral and acceptance-based approaches may help. The evidence is encouraging, but it is not yet broad or strong enough to treat one protocol as universally proven.',
    implication:
      'Reform can responsibly translate brief skills such as urge observation, values clarification, behavior-chain reflection, and concrete next actions.',
    boundary:
      'We cannot claim that an app, a specific exercise, or abstinence itself has already been proven effective for every person.',
    sources: [
      {
        label: 'ACT randomized trial · Crosby & Twohig, 2016',
        href: 'https://digitalcommons.usu.edu/psych_facpub/1355/',
      },
      {
        label: 'Preregistered treatment review · Antons et al., 2022',
        href: 'https://pubmed.ncbi.nlm.nih.gov/36083776/',
      },
    ],
  },
  {
    number: '02',
    label: 'Digital self-help',
    title: 'Private, low-barrier support is plausible. Keeping people engaged is part of the science.',
    body:
      'A six-week web-based self-help trial reported promising changes in pornography use, craving, self-perceived addiction, and avoidance self-efficacy. It also experienced substantial attrition, which makes completion and follow-up central design problems.',
    implication:
      'Reform should make check-ins brief, make return after a lapse easy, and study why people disengage—not hide dropout behind download counts.',
    boundary:
      'Promising preliminary results from one program do not establish that Reform works.',
    sources: [
      {
        label: 'Hands-off randomized study · Bőthe et al., 2021',
        href: 'https://pubmed.ncbi.nlm.nih.gov/34727088/',
      },
    ],
  },
  {
    number: '03',
    label: 'Assessment and context',
    title: 'Frequency is not the same thing as loss of control, distress, or impairment.',
    body:
      'ICD-11 guidance emphasizes persistent difficulty controlling repetitive sexual behavior together with meaningful distress or impaired functioning. International research also shows the need for culturally sensitive, standardized assessment.',
    implication:
      'Reform should ask about control, coping, functioning, values, and context—then treat any score as one signal among many.',
    boundary:
      'Reform does not diagnose CSBD. High use or moral disapproval alone should never be presented as a clinical verdict.',
    sources: [
      {
        label: 'ICD-11 clinical framing · Kraus et al., 2018',
        href: 'https://pubmed.ncbi.nlm.nih.gov/29352554/',
      },
      {
        label: 'International Sex Survey · Bőthe et al., 2023',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10316175/',
      },
    ],
  },
  {
    number: '04',
    label: 'Moment-level support',
    title: 'The phone can help us study the moment—but timing and content need testing.',
    body:
      'Digital-health research shows how brief assessments can capture changing context near a behavior and how microrandomized trials can test which intervention is useful at which moment. Much of this work is adjacent to PPU, so it informs the method rather than proving the product.',
    implication:
      'Reform can test short prompts at carefully chosen moments and optimize for values-based action, not constant attention.',
    boundary:
      'A plausible delivery method is not evidence of efficacy. More notifications are not automatically more support.',
    sources: [
      {
        label: 'Digital health and addiction · Marsch, 2020',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7462117/',
      },
      {
        label: 'Mobile ACT microrandomized trial · Kroska Thomas et al., 2023',
        href: 'https://pubmed.ncbi.nlm.nih.gov/37184896/',
      },
    ],
  },
  {
    number: '05',
    label: 'The current app landscape',
    title: 'A crowded app store is not the same thing as an evidence base.',
    body:
      'A content analysis identified 170 English-language apps marketed for managing problematic pornography use. The study found a wide range of approaches and a lack of direct evidence supporting their efficacy or safety.',
    implication:
      'Reform should publish its intervention logic, measure outcomes that matter, and update the product when evidence contradicts an assumption.',
    boundary:
      'Blocking, streaks, reviews, and time-in-app cannot substitute for validated outcomes and safety monitoring.',
    sources: [
      {
        label: 'PPU app content analysis · Henry et al., 2022',
        href: 'https://mro.massey.ac.nz/handle/10179/69499',
      },
    ],
  },
];

const researchQuestions = [
  {
    icon: ClipboardCheck,
    title: 'Can people actually use it?',
    question:
      'Can adults complete low-burden pulses and brief exercises in real life, then return after a missed check-in or lapse?',
    signal: 'Feasibility, acceptability, completion, reasons for disengagement, and return after lapse.',
  },
  {
    icon: BrainCircuit,
    title: 'What helps in the moment?',
    question:
      'Which prompt, skill, or change of context increases the chance of a values-consistent action when an urge is present?',
    signal: 'Immediate change in chosen response, urge relationship, avoidance, and values-based action.',
  },
  {
    icon: FileSearch,
    title: 'Which patterns are useful?',
    question:
      'Can consented daily reports reveal person-specific triggers and protective conditions that are useful without becoming a predictive verdict?',
    signal: 'Repeated within-person associations that remain transparent, revisable, and understandable.',
  },
  {
    icon: Target,
    title: 'Does life get better?',
    question:
      'Over time, does use of Reform coincide with less impaired control and distress—and better functioning, agency, and goal attainment?',
    signal: 'Validated self-report, individual goals, daily functioning, and sustained change beyond a streak.',
  },
  {
    icon: Scale,
    title: 'For whom, and at what cost?',
    question:
      'How do culture, faith, values conflict, gender, sexual orientation, and baseline severity shape benefit, burden, and interpretation?',
    signal: 'Unequal effects, unintended shame, false reassurance, privacy concerns, and help-seeking.',
  },
];

const roadmap = [
  {
    phase: 'Phase 0',
    status: 'Before outcome claims',
    title: 'Co-design the intervention and the safeguards',
    body:
      'Work with adults who have lived experience, clinicians, and researchers to refine language, burden, referral paths, data choices, and the theory of change.',
    outputs: ['Usability findings', 'Safety protocol', 'Predefined intervention model'],
  },
  {
    phase: 'Phase 1',
    status: 'Feasibility',
    title: 'Learn whether the experience works in real life',
    body:
      'Run a time-bounded pilot focused on acceptability, completion, retention, technical reliability, return after lapse, and any signs of harm.',
    outputs: ['Feasibility thresholds', 'Attrition analysis', 'Refined measures'],
  },
  {
    phase: 'Phase 2',
    status: 'Optimization',
    title: 'Test the smallest useful intervention',
    body:
      'Use microrandomization where appropriate to compare prompt timing, content, and dose—and identify what helps in the next few hours, not only at study end.',
    outputs: ['Proximal effects', 'Better timing rules', 'Lower notification burden'],
  },
  {
    phase: 'Phase 3',
    status: 'Controlled evaluation',
    title: 'Ask whether Reform improves meaningful outcomes',
    body:
      'Compare Reform with a credible active alternative, preregister primary outcomes, track adverse events, and distinguish engagement from effectiveness.',
    outputs: ['Controlled outcome estimates', 'Safety results', 'Subgroup uncertainty'],
  },
  {
    phase: 'Phase 4',
    status: 'Long-term learning',
    title: 'Follow durability, equity, and real-world use',
    body:
      'Study whether gains hold, where the product fails, who is underserved, and whether changes to the intervention preserve or improve its effect.',
    outputs: ['Longitudinal outcomes', 'Model drift review', 'Published updates'],
  },
];

const measurementGroups = [
  {
    icon: Compass,
    label: 'Change that matters',
    title: 'Agency, control, and functioning',
    items: [
      'Difficulty controlling the behavior',
      'Distress and interference with daily life',
      'Progress toward the person’s own goal',
      'Values-based and protective actions',
    ],
  },
  {
    icon: Sparkles,
    label: 'The moment itself',
    title: 'Context and chosen response',
    items: [
      'Urge intensity and relationship to the urge',
      'Mood, context, sleep, and isolation',
      'The action chosen next',
      'Whether the prompt felt useful or burdensome',
    ],
  },
  {
    icon: HeartHandshake,
    label: 'Quality of engagement',
    title: 'Usefulness—not stickiness',
    items: [
      'Check-in and exercise completion',
      'Return after a missed day or lapse',
      'Reasons for disengagement',
      'No optimization for time-in-app alone',
    ],
  },
  {
    icon: ShieldCheck,
    label: 'Safety',
    title: 'Harms we must look for',
    items: [
      'Increased shame or moralization',
      'False reassurance or delayed care',
      'Privacy, trust, and notification exposure',
      'Unequal burden across groups',
    ],
  },
];

const commitments = [
  {
    icon: LockKeyhole,
    title: 'Collect less',
    body: 'Use data minimization, clear consent, and understandable controls. No passive surveillance by default.',
  },
  {
    icon: BookOpenCheck,
    title: 'Predefine the test',
    body: 'Preregister confirmatory studies, primary outcomes, exclusions, and analysis plans before looking at results.',
  },
  {
    icon: Scale,
    title: 'Publish the miss',
    body: 'Report null findings, dropout, adverse events, and subgroup uncertainty—not only favorable averages.',
  },
  {
    icon: UsersRound,
    title: 'Keep values user-led',
    body: 'Make faith and values reflection optional, and separate moral conflict from impaired control and functioning.',
  },
  {
    icon: HeartHandshake,
    title: 'Know the boundary',
    body: 'Reform is not diagnosis, therapy, or emergency care. Build clear routes to qualified professional support.',
  },
  {
    icon: Microscope,
    title: 'Stay revisable',
    body: 'Treat every product assumption as testable. Change the experience when evidence says it should change.',
  },
];

function SectionLabel({ children, light = false }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.17em] ${light ? 'text-gold' : 'text-moss'}`}>
      {children}
    </p>
  );
}

function SourceLink({ source }) {
  return (
    <a
      href={source.href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-start gap-2 text-xs font-semibold leading-5 text-charcoal/55 transition-colors hover:text-moss"
    >
      <ArrowUpRight size={14} className="mt-0.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span>{source.label}</span>
    </a>
  );
}

export default function ResearchPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_25%,rgba(148,199,181,0.45),transparent_30%),radial-gradient(circle_at_86%_15%,rgba(185,198,232,0.55),transparent_29%),linear-gradient(135deg,#F3F1DB_0%,#EEF2EB_58%,#E7EEF2_100%)] px-5 py-20 md:px-8 md:py-28">
        <div className="absolute right-[9%] top-20 hidden h-32 w-32 rotate-6 rounded-[2.5rem] border border-charcoal/10 bg-white/30 backdrop-blur-sm lg:block" />
        <div className="absolute right-[16%] top-36 hidden h-32 w-32 -rotate-6 rounded-[2.5rem] border border-charcoal/10 bg-gold/25 lg:block" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.15em] text-charcoal/45">
            <span className="rounded-full border border-charcoal/15 bg-white/30 px-3 py-2">Research program</span>
            <span>Working plan · Updated July 2026</span>
          </div>

          <div className="mt-14 grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div>
              <SectionLabel>Evidence before certainty</SectionLabel>
              <h1 className="mt-6 max-w-5xl font-serif text-6xl leading-[0.9] tracking-tight text-charcoal sm:text-7xl md:text-[6.5rem]">
                Researching what helps people quit porn <span className="italic text-moss">for good.</span>
              </h1>
            </div>

            <div className="pb-2">
              <p className="max-w-xl text-lg leading-8 text-charcoal/65 md:text-xl">
                Our goal is not to build another app that claims to have the answer. It is to learn—carefully and transparently—what helps people understand the pattern, act sooner, and make durable change.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href="#roadmap" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-xs font-bold uppercase tracking-[0.15em] text-parchment transition-all hover:-translate-y-0.5 hover:bg-forest">
                  See the research plan
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#evidence-base" className="inline-flex min-h-14 items-center justify-center rounded-full border border-charcoal/25 px-7 text-xs font-bold uppercase tracking-[0.15em] text-charcoal transition-all hover:-translate-y-0.5 hover:border-charcoal">
                  Explore the evidence
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-charcoal px-5 py-20 text-parchment md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <SectionLabel light>The question underneath the product</SectionLabel>
            <div className="mt-8 flex items-center gap-4 text-parchment/50">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-parchment/15 bg-white/[0.04] text-gold">
                <Beaker size={21} />
              </span>
              <span className="text-xs uppercase tracking-[0.15em]">A program, not a promise</span>
            </div>
          </div>
          <div>
            <p className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              Can brief, private, evidence-informed support help someone move from an automatic loop toward a life they chose?
            </p>
            <p className="mt-8 max-w-3xl text-base leading-8 text-parchment/55 md:text-lg">
              That requires more than counting abstinent days. We need to understand agency, impaired control, distress, functioning, values, safety, and what happens after the person closes the app.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>The honest starting point</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
              Promising signals.<br />Important unknowns.
            </h2>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-[2.5rem] border border-charcoal/10 bg-white/25 lg:grid-cols-2">
            <article className="p-7 sm:p-10 lg:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal">
                <Check size={14} /> What the evidence suggests
              </span>
              <ul className="mt-8 space-y-6">
                {[
                  'CBT- and ACT-based skills are credible intervention ingredients.',
                  'Private digital support may reduce barriers to seeking help.',
                  'Context, coping, impaired control, and functioning matter more than frequency alone.',
                  'Brief, in-the-moment assessment can help study changing risk and protective conditions.',
                ].map((item) => (
                  <li key={item} className="flex gap-4 text-base leading-7 text-charcoal/70">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-moss" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="border-t border-charcoal/10 bg-[#E9E7DF] p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-parchment">
                <Microscope size={14} /> What still needs testing
              </span>
              <ul className="mt-8 space-y-6">
                {[
                  'Whether Reform improves outcomes beyond credible alternatives.',
                  'Which microintervention helps which person in which moment.',
                  'How to support return without making streaks or shame the engine.',
                  'Whether benefits are durable, equitable, and worth the data burden.',
                ].map((item) => (
                  <li key={item} className="flex gap-4 text-base leading-7 text-charcoal/70">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="evidence-base" className="scroll-mt-32 bg-[#EBE9E1] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionLabel>The evidence beneath Reform</SectionLabel>
              <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-6xl">
                What each body of research lets us say.
              </h2>
              <p className="mt-7 max-w-lg text-base leading-8 text-charcoal/60">
                We separate product implications from evidence boundaries so a useful idea never quietly turns into an unsupported promise.
              </p>
              <p className="mt-5 max-w-lg text-xs leading-6 text-charcoal/45">
                Source links open the original paper or an authoritative research repository. Adjacent evidence is labeled and used to inform method—not to claim Reform’s effectiveness.
              </p>
            </div>

            <div className="space-y-5">
              {evidenceFoundations.map((foundation) => (
                <article key={foundation.number} className="rounded-[2.25rem] border border-charcoal/10 bg-parchment p-6 shadow-[0_16px_45px_rgba(38,39,38,0.05)] sm:p-8">
                  <div className="flex items-center justify-between gap-5 border-b border-charcoal/10 pb-5">
                    <span className="font-serif text-3xl text-moss">{foundation.number}</span>
                    <span className="text-right text-[10px] font-bold uppercase tracking-[0.15em] text-charcoal/40">{foundation.label}</span>
                  </div>
                  <h3 className="mt-7 max-w-2xl font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{foundation.title}</h3>
                  <p className="mt-5 text-sm leading-7 text-charcoal/60">{foundation.body}</p>

                  <div className="mt-7 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-[#DDEBE5] p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-moss">Product implication</p>
                      <p className="mt-3 text-sm leading-6 text-charcoal/70">{foundation.implication}</p>
                    </div>
                    <div className="rounded-2xl bg-[#EFE3DF] p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-clay">Evidence boundary</p>
                      <p className="mt-3 text-sm leading-6 text-charcoal/70">{foundation.boundary}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-charcoal/10 pt-5">
                    {foundation.sources.map((source) => <SourceLink key={source.href} source={source} />)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <SectionLabel>Five questions worth answering</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
              Success is more than a download, a streak, or a promise.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[2.5rem] border border-charcoal/10 bg-charcoal/10 md:grid-cols-2 lg:grid-cols-3">
            {researchQuestions.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className={`bg-parchment p-7 sm:p-9 ${index === 4 ? 'lg:col-span-2' : ''}`}>
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/35 text-charcoal"><Icon size={21} /></span>
                    <span className="font-serif text-2xl text-charcoal/25">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-serif text-3xl tracking-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-charcoal/65">{item.question}</p>
                  <div className="mt-7 border-t border-charcoal/10 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-moss">What we would look for</p>
                    <p className="mt-2 text-xs leading-6 text-charcoal/50">{item.signal}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="roadmap" className="scroll-mt-32 bg-charcoal px-5 py-24 text-parchment md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <SectionLabel light>A staged research roadmap</SectionLabel>
              <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-6xl">
                Evidence should grow in the right order.
              </h2>
              <p className="mt-7 max-w-lg text-base leading-8 text-parchment/55">
                Start by finding out whether the experience is usable and safe. Optimize the intervention next. Test outcomes only after the mechanism and study are ready.
              </p>
            </div>

            <ol className="relative border-l border-parchment/15">
              {roadmap.map((item, index) => (
                <li key={item.phase} className={`relative pl-8 sm:pl-12 ${index < roadmap.length - 1 ? 'pb-12' : ''}`}>
                  <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-[3px] border-charcoal bg-gold ring-1 ring-gold/50" />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold">{item.phase}</span>
                    <span className="rounded-full border border-parchment/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-parchment/45">{item.status}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-3xl tracking-tight">{item.title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-parchment/55">{item.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.outputs.map((output) => (
                      <span key={output} className="rounded-full bg-white/[0.05] px-3 py-2 text-[10px] text-parchment/50">{output}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#DDEBE5] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>What we measure</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
              Measure change in life—not just activity in an app.
            </h2>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {measurementGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="rounded-[2.25rem] border border-charcoal/10 bg-parchment/80 p-7 sm:p-9">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-charcoal text-gold"><Icon size={21} /></span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-moss">{group.label}</p>
                      <h3 className="mt-1 font-serif text-2xl">{group.title}</h3>
                    </div>
                  </div>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3 rounded-2xl border border-charcoal/8 bg-white/35 p-4 text-xs leading-5 text-charcoal/60">
                        <Check size={15} className="mt-0.5 shrink-0 text-moss" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <div>
              <SectionLabel>Research commitments</SectionLabel>
              <h2 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight md:text-6xl">
                The standard we want to be held to.
              </h2>
              <p className="mt-7 text-base leading-8 text-charcoal/60">
                Researching a private and often shame-laden behavior demands more than a consent checkbox.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[2.5rem] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2">
              {commitments.map((commitment) => {
                const Icon = commitment.icon;
                return (
                  <article key={commitment.title} className="bg-[#EBE9E1] p-7 sm:p-8">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/35"><Icon size={19} /></span>
                    <h3 className="mt-6 font-serif text-2xl">{commitment.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-charcoal/60">{commitment.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-[radial-gradient(circle_at_12%_40%,rgba(148,199,181,0.55),transparent_30%),radial-gradient(circle_at_88%_25%,rgba(185,198,232,0.45),transparent_30%),#30312F] px-7 py-16 text-center text-parchment sm:px-12 md:py-24">
          <div className="relative mx-auto max-w-4xl">
            <SectionLabel light>Help us study what actually helps</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.96] tracking-tight md:text-7xl">
              Build the evidence with us.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-parchment/60 md:text-lg">
              We want early users, researchers, clinicians, and people with lived experience to help us ask better questions—and recognize when an answer is not good enough.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="/#early-access" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 text-xs font-bold uppercase tracking-[0.15em] text-charcoal transition-all hover:-translate-y-0.5 hover:bg-parchment">
                Join early access
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#evidence-base" className="inline-flex min-h-14 items-center justify-center rounded-full border border-parchment/20 px-7 text-xs font-bold uppercase tracking-[0.15em] text-parchment transition-colors hover:border-parchment/50">
                Review the sources
              </a>
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.12em] text-parchment/35">
              Reform is not diagnosis, therapy, or emergency care.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
