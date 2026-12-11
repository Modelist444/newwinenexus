import { useState } from 'react';

/**
 * Share an image with words and a link: the image itself where the device can share files, otherwise the link,
 * otherwise the words and link copied. Closing the share sheet is not an error.
 */
export function useShareFile({ src, fileName, title, text, url }: { src: string; fileName: string; title: string; text: string; url: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const share = async () => {
    try {
      if (navigator.share) {
        try {
          const blob = await (await fetch(src)).blob();
          const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' });
          if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({ files: [file], title, text });
            return;
          }
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          /* fall through to sharing the link */
        }
        await navigator.share({ title, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 2500);
    }
  };

  return { share, status };
}
