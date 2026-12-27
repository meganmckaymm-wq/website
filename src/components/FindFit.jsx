import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail } from 'lucide-react';
import { findFit, site } from '../data/content';
import Reveal from './Reveal';
import SectionHeading, { Accent } from './SectionHeading';

const tones = { sky: 'bg-sky', blush: 'bg-blush', butter: 'bg-butter' };

function Choice({ title, text, tone, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex h-full w-full flex-col rounded-[2rem] border-2 border-wine p-7 text-left shadow-[4px_4px_0_0_#835e48] transition duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#835e48] active:translate-y-0.5 active:shadow-none ${tones[tone] || 'bg-paper'}`}
    >
      <span className="font-display text-2xl font-semibold leading-tight">{title}</span>
      <span className="mt-3 text-lg leading-relaxed text-wine">{text}</span>
      <span aria-hidden="true" className="mt-5 grid size-10 place-items-center self-end rounded-full bg-wine text-paper transition group-hover:translate-x-0.5">
        <ArrowRight className="size-5" />
      </span>
    </button>
  );
}

export default function FindFit({ initialType = null }) {
  const [type, setType] = useState(initialType);
  const [need, setNeed] = useState(null);

  const typeInfo = type ? findFit.types.find((t) => t.id === type) : null;
  const needInfo = type && need ? findFit.needs[type].find((n) => n.id === need) : null;
  const result = needInfo ? findFit.recs[needInfo.rec] : null;

  const back = () => {
    if (need) setNeed(null);
    else setType(null);
  };

  const mailto = () => {
    const subject = `Quote request: ${result.name}`;
    const body = `Hi Megan,\n\nI used your "Find your fit" guide and ${result.name} looks right for me.\n\nAbout me: ${typeInfo.title}\nI am looking for: ${needInfo.title}\n\nMy business:\nWhat I would like help with:\n\nThank you!`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="find-your-fit" aria-labelledby="fit-title" className="px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="fit-title"
          eyebrow="Find your fit"
          title={
            <>
              Where should you <Accent>start?</Accent>
            </>
          }
        />

        {type && (
          <div className="mt-6">
            <button
              type="button"
              onClick={back}
              className="inline-flex items-center gap-2 rounded-full border-2 border-wine px-4 py-2 font-display text-sm font-semibold transition hover:bg-wine hover:text-paper"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Back
            </button>
          </div>
        )}

        {!type && (
          <Reveal>
            <h3 className="mt-8 font-display text-2xl font-semibold">Which sounds most like you?</h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {findFit.types.map((t) => (
                <li key={t.id}>
                  <Choice {...t} onClick={() => setType(t.id)} />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {type && !need && (
          <Reveal>
            <h3 className="mt-8 font-display text-2xl font-semibold">What would help most right now?</h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {findFit.needs[type].map((n, i) => (
                <li key={n.id}>
                  <Choice title={n.title} text={n.text} tone={['sky', 'blush', 'butter'][i]} onClick={() => setNeed(n.id)} />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {result && (
          <Reveal>
            <article className="mt-8 rounded-[2.5rem] bg-paper p-3 shadow-soft">
              <div className="rounded-[2rem] bg-butter p-7 sm:p-9">
                <p className="font-serif text-xl italic">I recommend · {result.kind}</p>
                <h3 className="mt-1 font-display text-4xl font-bold leading-tight tracking-tight">{result.name}</h3>
              </div>
              <div className="px-5 pb-6 pt-6 sm:px-7">
                <p className="text-xl leading-relaxed text-wine">{result.why}</p>
                <ul className="mt-5 space-y-3 text-lg">
                  {result.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky">
                        <Check aria-hidden="true" className="size-3.5" />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={mailto()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-wine px-6 py-3.5 font-display text-base font-semibold text-paper transition duration-200 hover:-translate-y-0.5 hover:shadow-pop"
                  >
                    <Mail aria-hidden="true" className="size-5" />
                    Message me for a quote
                  </a>
                  <p className="text-base text-wine">I reply personally with a clear, fixed quote.</p>
                </div>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
