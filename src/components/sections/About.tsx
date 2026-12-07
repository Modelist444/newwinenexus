import { SITE } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const PILLARS = [
  { title: 'Faith', text: 'Learning to trust God and His Word in every part of life.' },
  { title: 'Prophecy', text: 'Hearing what the Spirit is saying and growing in the prophetic.' },
  { title: 'Miracles', text: 'Expecting God to move in power, healing and deliverance.' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading id="about-title" eyebrow="About us" title="A home to grow in the things of the Spirit">
            <p>
              {SITE.name} is a ministry in Jos, Plateau State, Nigeria, led by {SITE.leader}. We meet to worship, to study the
              Word and to be equipped as believers, and everyone is welcome.
            </p>
          </SectionHeading>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="card p-5">
                <h3 className="font-heading text-xl font-medium text-lilac-100">{pillar.title}</h3>
                <p className="mt-2 text-sm text-mauve-300 leading-relaxed">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="overflow-hidden rounded-card border border-lilac-300/10 bg-night-800">
            <img
              src="/images/nexus/nexus_5.jpg"
              alt="The congregation gathered in the hall at a New Wine meeting"
              width={1080}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
