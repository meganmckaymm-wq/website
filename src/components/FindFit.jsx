import { useState } from 'react';
import { ArrowLeft, Check, Mail } from 'lucide-react';
import { findFit, site } from '../data/content';
import Reveal from './Reveal';
import SectionHeading, { Accent } from './SectionHeading';

const tones = { sky: 'bg-sky', blush: 'bg-blush', butter: 'bg-butter' };

function Choice({ title, text, tone, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex h-full w-full flex-col rounded-[2rem] p-7 text-left shadow-soft transition duration-200 hover:-translate-y-1 ${tones[tone] || 'bg-paper'}`}
    >
      <span className="font-display text-2xl font-semibold leading-tight">{title}</span>
      <span className="mt-3 text-lg leading-relaxed text-wine">{text}</span>
    </button>
  );
}

export default function FindFit({ initialType = null }) {
  const [type, setType] = useState(initialType);
  const [need, setNeed] = useState(null);
  const [rec, setRec] = useState(null);

  const key = type && need ? `${type}:${need}` : null;
  const depth = key ? findFit.depth[key] : null;
  const recId = rec || (key && !depth ? findFit.direct[key] : null);
  const result = recId ? findFit.recs[recId] : null;

  const back = () => {
    if (rec) setRec(null);
    else if (need) setNeed(null);
    else if (type) setType(null);
  };
  const reset = () => {
    setType(null);
    setNeed(null);
    setRec(null);
  };

  const typeLabel = type ? findFit.types.find((t) => t.id === type).title : '';
  const needLabel = need ? findFit.needs.find((n) => n.id === need).title : '';

  let step = 1;
  if (type) step = 2;
  if (type && need) step = 3;
  if (result) step = 4;

  const mailto = () => {
    const subject = `Quote request: ${result.name}`;
    const body = `Hi Megan,\n\nI used your "Find your fit" guide and ${result.name} looks right for me.\n\nAbout me: ${typeLabel}\nI am looking for: ${needLabel}\n\nMy business:\nMy budget (optional):\nWhat I would like help with:\n\nThank you!`;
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
              Let&rsquo;s find the right place <Accent>to start.</Accent>
            </>
          }
          intro="Answer a few quick questions and I will point you to the service that fits. Then send me a message and I will reply with a clear quote."
        />

        <p className="mt-8 font-display text-sm font-semibold uppercase tracking-widest text-wine/70" aria-live="polite">
          {result ? 'My recommendation' : `Step ${step} of 3`}
        </p>

        {(type || need) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={back}
              className="inline-flex items-center gap-2 rounded-full border-2 border-wine px-4 py-2 font-display text-sm font-semibold transition hover:bg-wine hover:text-paper"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Back
            </button>
            {type && <span className="rounded-full bg-sky px-4 py-2 text-sm font-medium">{typeLabel}</span>}
            {need && <span className="rounded-full bg-blush px-4 py-2 text-sm font-medium">{needLabel}</span>}
          </div>
        )}

        {!type && (
          <Reveal>
            <h3 className="mt-6 font-display text-2xl font-semibold">Where is your business right now?</h3>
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
            <h3 className="mt-6 font-display text-2xl font-semibold">What would help you most right now?</h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {findFit.needs.map((n, i) => (
                <li key={n.id}>
                  <Choice {...n} tone={['sky', 'blush', 'butter'][i]} onClick={() => setNeed(n.id)} />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {type && need && depth && !rec && (
          <Reveal>
            <h3 className="mt-6 font-display text-2xl font-semibold">{depth.q}</h3>
            <ul className={`mt-6 grid gap-5 ${depth.options.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {depth.options.map((o, i) => (
                <li key={o.id}>
                  <Choice title={o.title} text={o.text} tone={['sky', 'blush', 'butter'][i]} onClick={() => setRec(o.rec)} />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {result && (
          <Reveal>
            <article className="mt-6 rounded-[2.5rem] bg-paper p-3 shadow-soft">
              <div className="rounded-[2rem] bg-butter p-7 sm:p-9">
                <p className="font-serif text-xl italic">{result.kind}</p>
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
                <p className="mt-5 text-lg text-wine">{result.next}</p>
                <p className="mt-5 rounded-2xl bg-blush/60 px-5 py-4 text-base leading-relaxed">
                  Every brand is a little different, so I send you a clear, fixed quote after a short message. Tell me about your business and what you need.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={mailto()}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-wine px-6 py-3.5 font-display text-base font-semibold text-paper transition duration-200 hover:-translate-y-0.5 hover:shadow-pop"
                  >
                    <Mail aria-hidden="true" className="size-5" />
                    Message me for a quote
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center justify-center rounded-full border-2 border-wine px-6 py-3.5 font-display text-base font-semibold transition duration-200 hover:bg-wine hover:text-paper"
                  >
                    Start over
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
