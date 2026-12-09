/*
 * FOR THE MINISTRY TO REVIEW BEFORE RELYING ON IT.
 * This accessibility statement describes the website as built and checked in December 2026. Please read it, and
 * update it (and the "updated" date below) whenever the site changes or someone reports a problem.
 */
import { SITE } from '../data/site';
import { InfoPage } from './InfoPage';

const UPDATED = '9 December 2026';

export const ACCESSIBILITY_META = {
  path: '/accessibility/',
  title: `Accessibility | ${SITE.name}`,
  description: `How the ${SITE.name} website is built to be usable by everyone, what we know still falls short, and how to tell us about a problem.`,
};

export function Accessibility() {
  const email = SITE.emails.primary;
  return (
    <InfoPage path={ACCESSIBILITY_META.path} eyebrow="Accessibility" title="A website everyone can use" updated={UPDATED}>
      <p>
        We want everyone to be able to find our meeting times, plan a visit, watch and give, whatever device they use and however they use it.
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
      </p>

      <h2>What we have done</h2>
      <ul>
        <li>The site can be used with a keyboard, with a clear outline showing where you are, and a link to skip straight to the content.</li>
        <li>Text and buttons have strong contrast against their background, and text can be enlarged in your browser.</li>
        <li>Photos have short descriptions for screen readers; purely decorative images are skipped.</li>
        <li>If your device is set to reduce motion, the site keeps movement to a minimum.</li>
        <li>Meeting times, the next gathering and the address are plain text, and still show if JavaScript is switched off.</li>
        <li>The site has been checked with automated accessibility tools.</li>
      </ul>

      <h2>What we know still falls short</h2>
      <ul>
        <li>Videos are hosted on YouTube. We cannot yet promise captions or transcripts for every service and teaching.</li>
        <li>
          The map comes from Google Maps and may be hard to use with some assistive technology. The address and a directions link are always
          given as text beside it.
        </li>
        <li>
          The downloadable giving image and meetings flyer are pictures. The giving details and meeting times are also written out as text on the page.
        </li>
      </ul>

      <h2>Tell us about a problem</h2>
      <p>
        If anything on this site is hard for you to use, please tell us, and say which page or section it was. Email {email} or call{' '}
        {SITE.phones[0].number}. We will do our best to fix it, and to give you the information you need in another way meanwhile.
      </p>
    </InfoPage>
  );
}
