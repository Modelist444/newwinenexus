/*
 * FOR THE MINISTRY TO REVIEW BEFORE RELYING ON IT.
 * This privacy page was written to describe only what this website really does, as built. It is not legal advice.
 * Please read it, change anything the ministry does differently (for example, how long messages are kept, or who
 * reads them), and update the "updated" date below when you do.
 *
 * Parts of it follow the site's own settings in src/data/site.ts, so they stay true when those change:
 * the prayer form (forms.web3formsAccessKey), WhatsApp (whatsapp), visit statistics (analyticsEndpoint) and
 * offline use (offline).
 */
import { SITE } from '../data/site';
import { InfoPage } from './InfoPage';

const UPDATED = '12 December 2026';

export const PRIVACY_META = {
  path: '/privacy/',
  title: `Privacy | ${SITE.name}`,
  description: `What the ${SITE.name} website does with your information: no cookies, no tracking, and what happens when you send us a message.`,
};

export function Privacy() {
  const formSends = SITE.forms.web3formsAccessKey !== '';
  const stats = SITE.analyticsEndpoint !== '';
  const email = SITE.emails.primary;
  const embed = !!(SITE.waystreamEmbedPortrait && SITE.waystreamEmbedLandscape && SITE.waystreamLiveUrl);
  return (
    <InfoPage path={PRIVACY_META.path} eyebrow="Privacy" title="Your privacy on this website" updated={UPDATED}>
      <h2>In short</h2>
      <ul>
        <li>This website itself uses no cookies and no advertising, and it does not follow you around the web.</li>
        {embed && (
          <li>
            The live audio player on the home page is Waystream's own, and it brings Waystream's own measurement tools with it (see "Videos, live
            audio, the map and other sites" below).
          </li>
        )}
        <li>We only receive information about you if you choose to send us a message.</li>
        <li>We never sell or share what you send us.</li>
      </ul>

      <h2>When you send us a message</h2>
      <p>
        The prayer and message form in the Visit section asks for your name, your email address, your phone number (if you want to give it), a
        topic and your message.
      </p>
      {formSends ? (
        <p>
          When you press Send, the form passes your message to Web3Forms, a form service, which delivers it by email to our inbox, {email}. Web3Forms
          handles it under its own privacy policy.
        </p>
      ) : (
        <p>
          When you press Send, nothing is sent by this website. Your own email app opens with your message written out, addressed to {email}, and
          you decide whether to send it.
        </p>
      )}
      {SITE.whatsapp && <p>If you choose WhatsApp instead, WhatsApp opens with your message, and it is sent from your own WhatsApp account.</p>}
      <p>We use what you send only to pray for you and to reply to you. To ask us to delete a message you sent, email {email}.</p>

      <h2>Visit statistics</h2>
      {stats ? (
        <p>
          The site counts a few actions, such as copying an account number or playing a video, so we can see what is useful. These counts carry
          no cookies, no names and nothing you type. Nothing is counted at all if your browser asks sites not to track you (Do Not Track or
          Global Privacy Control).
        </p>
      ) : (
        <p>Visit statistics are switched off. Nothing about your visit is counted, sent or stored.</p>
      )}

      <h2>Closing an announcement</h2>
      <p>
        If you close the announcement of a special gathering at the top of the home page, your browser remembers that on your device, so it
        stays closed on your next visit. Nothing is sent to us. Clearing this site's data in your browser settings brings it back.
      </p>

      {SITE.offline && (
        <>
          <h2>Saved for offline use</h2>
          <p>
            So that the site still opens on a poor connection, your browser keeps copies of this site's own pages, code, fonts and some photos on
            your device. They are only used to show you the site, and are never sent anywhere. You can remove them at any time by clearing this
            site's data in your browser settings.
          </p>
        </>
      )}

      <h2>Videos, live audio, the map and other sites</h2>
      <ul>
        <li>
          Videos come from YouTube. Nothing loads from YouTube until you press play, and the player uses YouTube's privacy-enhanced mode. Once a
          video plays, YouTube's privacy policy applies.
        </li>
        {embed ? (
          <li>
            Live audio comes from Waystream. Its player is part of the home page, so it is ready when you want to listen: it loads when you scroll
            near it, or shortly after the page has loaded during our meeting times and special gatherings. When it loads, Waystream receives the
            usual details any website gets from your browser, such as your internet address, and may collect standard connection data. Its player
            also loads measurement and advertising tools from Google, Meta (Facebook) and Mixpanel; we saw these when we checked on 12 December
            2026. Nothing plays until you press play. Waystream's privacy policy applies to the player.
          </li>
        ) : (
          <li>
            Live audio is on Waystream. The Listen live buttons are plain links that open Waystream in a new tab. This site loads nothing from
            Waystream and tells Waystream nothing before you click. Once you are on Waystream, Waystream's own privacy policy applies.
          </li>
        )}
        <li>
          The map in the Visit section comes from Google Maps. It loads when you scroll near it, and Google receives the usual details any
          website gets from your browser, such as your internet address. Google's privacy policy applies.
        </li>
        <li>
          Links to YouTube, Waystream, Facebook, WhatsApp, Google Maps and your email or phone app take you away from this site, and that service's own
          privacy policy applies there.
        </li>
        <li>No payment is made on this website. The Give section only shows our account details, for you to use with your own bank or app.</li>
      </ul>

      <h2>Questions</h2>
      <p>
        For any question about your information, email {email} or call {SITE.phones[0].number}.
      </p>
    </InfoPage>
  );
}
