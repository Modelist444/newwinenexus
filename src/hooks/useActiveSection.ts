import { useEffect, useState } from 'react';

/** Which of the given sections is crossing the middle band of the screen (for nav highlighting). */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let watcher: MutationObserver | undefined;

    // The sections below the hero load as a separate chunk; in dev they mount after the header, so wait for them.
    const attach = () => {
      const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
      if (!els.length) return false;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      els.forEach((el) => observer!.observe(el));
      return true;
    };
    if (!attach()) {
      watcher = new MutationObserver(() => {
        if (attach()) watcher?.disconnect();
      });
      watcher.observe(document.body, { childList: true, subtree: true });
    }

    // Nothing highlighted while the hero is on screen
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      watcher?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);
  return active;
}
