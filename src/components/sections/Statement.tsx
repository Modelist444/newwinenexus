import { prayerHandsPurple } from '../../data/photos';
import { SITE } from '../../data/site';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

/**
 * The ministry's own slogan, full bleed, set large over the clean dark curtain of a photo of prayer. The photo is
 * untouched: on large screens the words sit on the dark area to the left of the raised hands; on phones they sit
 * low, over a small neutral scrim. The words are the ministry's (SITE.tagline), never invented.
 */
export function Statement() {
  const words = SITE.tagline.split('·').map((w) => w.trim());
  return (
    <section aria-label={`Our slogan: ${words.join(', ')}`} className="theme-photo relative isolate overflow-hidden">
      <div className="relative h-[92svh] min-h-[36rem] lg:h-[100svh] lg:max-h-[64rem]">
        <Photo
          photo={prayerHandsPurple}
          sizes="(orientation: portrait) 140vh, 100vw"
          decorative
          focal={[64, 30]}
          className="statement-photo absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="scrim-b absolute inset-x-0 bottom-0 h-[58%] lg:hidden" />
        <div className="container-x relative flex h-full flex-col justify-end pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:justify-start lg:pb-0 lg:pt-[13svh]">
          <Reveal>
            <figure>
              <blockquote>
                <p className="statement-words font-heading font-medium text-fg-strong">
                  {words.map((w, i) => (
                    <span key={w} className="block">
                      {i === words.length - 1 ? <em className="text-champagne-300">{w}.</em> : `${w}.`}
                    </span>
                  ))}
                </p>
              </blockquote>
              <figcaption className="eyebrow mt-8">
                <span>Our slogan</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
