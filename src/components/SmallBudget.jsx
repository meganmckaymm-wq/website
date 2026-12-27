import { Mail } from 'lucide-react';
import { smallBudget, site } from '../data/content';
import Reveal from './Reveal';
import SectionHeading, { Accent } from './SectionHeading';

const tones = { blush: 'bg-blush', sky: 'bg-sky', butter: 'bg-butter' };

const mailto = (budget) => {
  const subject = `Enquiry from your website, budget: ${budget}`;
  const body = `Hi Megan,\\n\\nBudget: ${budget} (excl. VAT)\\nMy business:\\nWhat I need help with:\\n\\nThank you!`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export default function SmallBudget() {
  const d = smallBudget;
  return (
    <section id="start-small" aria-labelledby="start-small-title" className="px-4 pb-14 sm:px-6 sm:pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            id="start-small-title"
            eyebrow={d.eyebrow}
            title={
              <>
                Start small, <Accent>grow when you are ready.</Accent>
              </>
            }
            intro={d.intro}
          />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {d.options.map((o, i) => (
            <li key={o.name}>
              <Reveal delay={i * 90} className="h-full">
                <article className="flex h-full flex-col rounded-[2.5rem] bg-paper p-3 shadow-soft">
                  <div className={`rounded-[2rem] p-7 ${tones[o.tone]}`}>
                    <h3 className="font-display text-2xl font-semibold">{o.name}</h3>
                    <p className="mt-3 font-display text-4xl font-bold">{o.price}</p>
                    <p className="font-serif text-xl italic">{o.per} &middot; excl. VAT</p>
                  </div>
                  <p className="px-5 pb-6 pt-6 text-lg leading-relaxed text-wine">{o.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <div className="mt-8 rounded-[2.5rem] bg-paper p-7 shadow-soft sm:p-9">
            <h3 className="font-display text-2xl font-semibold">{d.budgetTitle}</h3>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-wine">{d.budgetText}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {d.budgets.map((b) => (
                <li key={b}>
                  <a
                    href={mailto(b)}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-wine px-6 py-3.5 font-display text-base font-semibold text-wine transition duration-200 hover:bg-wine hover:text-paper"
                  >
                    <Mail aria-hidden="true" className="size-5" />
                    {b}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
