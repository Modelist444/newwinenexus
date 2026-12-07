import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SITE } from '../../data/site';
import { Reveal } from '../ui/Reveal';

const PILLARS = [
  { n: '01', title: 'Faith', text: 'Learning to trust God and His Word in every part of life.' },
  { n: '02', title: 'Prophecy', text: 'Hearing what the Spirit is saying and growing in the prophetic.' },
  { n: '03', title: 'Miracles', text: 'Expecting God to move in power, healing and deliverance.' },
];

/** Image-led band: the photo bleeds to the edge of the screen, the words sit on deep ink beside it. */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="theme-photo relative scroll-mt-16 overflow-hidden">
      <div className="grid lg:min-h-[52rem] lg:grid-cols-2">
        {/* Photo */}
        <div className="relative h-[26rem] overflow-hidden sm:h-[34rem] lg:h-auto">
          <motion.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/hero/worship-surrender-640.webp 640w, /images/hero/worship-surrender-1024.webp 1024w"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <img
                src="/images/gallery/moment_5.jpg"
                alt="A worshipper with eyes closed and hands lifted during a New Wine meeting"
                width={1024}
                height={682}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[62%_35%]"
              />
            </picture>
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-ink-950 lg:block" />
        </div>

        {/* Words */}
        <div className="flex items-center">
          <div className="w-full px-5 pb-20 pt-4 sm:px-8 lg:px-16 lg:py-28 xl:px-24">
            <Reveal>
              <p className="eyebrow">About us</p>
              <h2 id="about-title" className="h-display mt-5">
                A home to grow in the things of the <em>Spirit</em>
              </h2>
              <p className="lede mt-6">
                {SITE.name} is a ministry in Jos, Plateau State, Nigeria, led by {SITE.leader}. We meet to worship, to study the
                Word and to be equipped as believers, and everyone is welcome.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-line">
              {PILLARS.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[6rem_1fr]">
                  <span className="numeral text-4xl text-accent sm:text-5xl" aria-hidden="true">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="text-2xl">{p.title}</h3>
                    <p className="mt-1.5 text-fg-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
