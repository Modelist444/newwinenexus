import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Background video, resized by Cloudinary to 1280x720 (about 0.6 MB instead of the 50 MB 4K original).
// The poster is the first frame of the same video, served by Cloudinary as a small JPEG.
const VIDEO_URL =
  'https://res.cloudinary.com/dishitjng/video/upload/q_auto,w_1280,c_scale,vc_h264/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4';
const POSTER_URL =
  'https://res.cloudinary.com/dishitjng/video/upload/so_0,w_1280,c_scale,q_auto/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.jpg';

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Play the video only on large screens, with no Save-Data, a fast connection and motion allowed. */
function useShouldPlayVideo(reduceMotion: boolean): boolean {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (reduceMotion) {
      setPlay(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 1024px)');
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const slow = !!conn && (conn.saveData === true || /(^|-)2g$|^3g$/.test(conn.effectiveType ?? ''));
    const update = () => setPlay(mq.matches && !slow);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduceMotion]);
  return play;
}

/** Fixed page background: a still image everywhere, the video on top of it on large screens. */
export function BackgroundMedia() {
  const reduceMotion = useReducedMotion() ?? false;
  const playVideo = useShouldPlayVideo(reduceMotion);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none bg-night-950" aria-hidden="true">
      <img
        src={POSTER_URL}
        alt=""
        width={1280}
        height={720}
        decoding="async"
        fetchPriority="low"
        className="absolute inset-0 w-full h-full object-cover opacity-35 brightness-[0.65] saturate-[0.75]"
      />
      {playVideo && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={POSTER_URL}
          className="absolute inset-0 w-full h-full object-cover opacity-35 brightness-[0.65] saturate-[0.75]"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
      )}
      {/* Purple wash so text stays readable over the image */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-950/85 via-night-950/65 to-night-950/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(84,40,107,0.35),transparent_60%)]" />
    </div>
  );
}
