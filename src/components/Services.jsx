import { services } from '../data/content';
import Reveal from './Reveal';
import SectionHeading, { Accent } from './SectionHeading';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="px-4 py-14 sm:py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="lg:ml-[8%]">
          <SectionHeading
            id="services-title"
            eyebrow="What I do"
            title={
              <>
                A creative team of one, <Accent>on your side.</Accent>
              </>
            }
            intro="Start with one thing, or let me run your feed. Everything is made to work together."
          />
        </Reveal>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} className={i % 2 === 1 ? 'lg:mt-12' : ''}>
              <Reveal delay={(i % 4) * 90} className="h-full">
                <ServiceCard service={s} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
