import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { renderAllSections } from '../lib/scroll';
import { useScrollLock } from '../hooks/useScrollLock';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, MoveLeft, Download, ArrowUpRight } from 'lucide-react';

// --- Data Structure ---
interface Image {
    url: string;
    caption: string;
    /** Intrinsic pixel size of the file, so the browser can reserve space before it loads. */
    w: number;
    h: number;
}

interface Album {
    id: string;
    title: string;
    description: string;
    cover: string;
    images: Image[];
}

const albums: Album[] = [
    {
        id: 'worship',
        title: "Worship & Encounter",
        description: "Deep moments of intimacy and high praise.",
        cover: "/images/gallery/worship_woman.jpg",
        images: [
            { url: "/images/gallery/worship_woman.jpg", caption: "Lost in His presence", w: 1024, h: 682 },
            { url: "/images/gallery/worship_purple_intense.jpg", caption: "Deep calls unto deep", w: 1024, h: 682 },
            { url: "/images/gallery/worship_singer.jpg", caption: "Prophetic sound", w: 1024, h: 682 },
            { url: "/images/gallery/worship_singer_2.jpg", caption: "Lifting up holy hands", w: 1024, h: 682 },
            { url: "/images/gallery/worship_prayer_group.jpg", caption: "United in prayer", w: 1024, h: 682 },
            { url: "/images/gallery/moment_1.jpg", caption: "Intimacy in worship", w: 1024, h: 682 },
            { url: "/images/gallery/worship_man_brown_shirt.jpg", caption: "Passionate pursuit", w: 1024, h: 682 },
            { url: "/images/gallery/worship_choir.jpg", caption: "The sound of many waters", w: 1024, h: 682 },
            { url: "/images/gallery/worship_woman_white_shirt.jpg", caption: "Heart of surrender", w: 1024, h: 682 },
            { url: "/images/gallery/worship_woman_glasses.jpg", caption: "Making melody to the Lord", w: 1024, h: 682 },
            { url: "/images/gallery/worship_woman_floral.jpg", caption: "Joy of salvation", w: 1024, h: 682 },
            { url: "/images/gallery/gallery_new_1.jpg", caption: "The sound of heaven", w: 1024, h: 682 },
            { url: "/images/gallery/moment_4.jpg", caption: "Atmosphere of glory", w: 1024, h: 682 },
            { url: "/images/gallery/gallery_new_2.jpg", caption: "Holy convocation", w: 1024, h: 682 },
            { url: "/images/gallery/moment_3.jpg", caption: "Prophetic release", w: 1024, h: 682 }
        ]
    },
    {
        id: 'prophetic',
        title: "Prophetic Ministry",
        description: "Declarations, prayer, and the move of the Spirit.",
        cover: "/images/gallery/prophetic_oil.jpg",
        images: [
            { url: "/images/gallery/prophetic_oil.jpg", caption: "The oil of gladness", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_speaker_1.jpg", caption: "Prophetic proclamation", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_men.jpg", caption: "Serving the Lord", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_preacher_sepia.jpg", caption: "Apostolic alignment", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_apostle_close.jpg", caption: "Apostolic grace", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_apostle_med.jpg", caption: "Ministry of the word", w: 1024, h: 682 },
            { url: "/images/gallery/prophetic_impartation.jpg", caption: "Impartation of grace", w: 1024, h: 682 },
            { url: "/images/gallery/worship_man_brown_shirt_2.jpg", caption: "Releasing the word", w: 1024, h: 682 },
            { url: "/images/gallery/moment_2.jpg", caption: "Intercession", w: 1024, h: 767 }
        ]
    },
    {
        id: 'community',
        title: "Community Life",
        description: "Fellowship, joy, and the family of God.",
        cover: "/images/gallery/community_joy.jpg",
        images: [
            { url: "/images/gallery/community_joy.jpg", caption: "Family and fellowship", w: 1024, h: 682 },
            { url: "/images/gallery/community_crowd_blue.jpg", caption: "Gathered in one accord", w: 1024, h: 682 },
            { url: "/images/gallery/gallery_new_3.jpg", caption: "Surrender", w: 1024, h: 682 },
            { url: "/images/gallery/moment_5.jpg", caption: "Kingdom joy", w: 1024, h: 682 }
        ]
    },
    {
        id: 'nexus',
        title: "Nexus Conference",
        description: "Highlights from the Nexus gathering — worship, ministry, and glory.",
        cover: "/images/nexus/nexus_2.jpg",
        images: [
            { url: "/images/nexus/nexus_2.jpg", caption: "Worship atmosphere", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_3.jpg", caption: "Glory in the house", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_4.jpg", caption: "Ministry moment", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_5.jpg", caption: "Kingdom convergence", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_6.jpg", caption: "Prophetic release", w: 1080, h: 771 },
            { url: "/images/nexus/nexus_7.jpg", caption: "Fire on the altar", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_8.jpg", caption: "Deep encounter", w: 1000, h: 750 },
            { url: "/images/nexus/nexus_9.jpg", caption: "Spirit-led worship", w: 1000, h: 750 },
            { url: "/images/nexus/nexus_10.jpg", caption: "The presence of God", w: 1600, h: 1143 },
            { url: "/images/nexus/nexus_11.jpg", caption: "Apostolic impartation", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_12.jpg", caption: "United in faith", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_13.jpg", caption: "Holy convocation", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_14.jpg", caption: "Kingdom alignment", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_15.jpg", caption: "Supernatural shift", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_16.jpg", caption: "Word and Spirit", w: 1600, h: 1200 },
            { url: "/images/nexus/nexus_17.jpg", caption: "Corporate prayer", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_18.jpg", caption: "Praise offering", w: 1170, h: 1600 },
            { url: "/images/nexus/nexus_19.jpg", caption: "Divine mandate", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_20.jpg", caption: "Spiritual awakening", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_21.jpg", caption: "Glory manifested", w: 771, h: 1080 },
            { url: "/images/nexus/nexus_22.jpg", caption: "Hearts on fire", w: 1280, h: 719 },
            { url: "/images/nexus/nexus_23.jpg", caption: "Anointed gathering", w: 1080, h: 771 },
            { url: "/images/nexus/nexus_24.jpg", caption: "Kingdom builders", w: 1600, h: 1066 },
            { url: "/images/nexus/nexus_25.jpg", caption: "Intercessory moment", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_26.jpg", caption: "Grace upon grace", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_27.jpg", caption: "Encounter service", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_28.jpg", caption: "Atmosphere of faith", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_29.jpg", caption: "Prophetic worship", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_30.jpg", caption: "Kingdom fellowship", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_31.jpg", caption: "Spirit-filled assembly", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_32.jpg", caption: "Power and glory", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_33.jpg", caption: "Ministry in action", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_34.jpg", caption: "Deep worship", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_35.jpg", caption: "Corporate anointing", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_36.jpg", caption: "Apostolic charge", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_37.jpg", caption: "Prophetic declaration", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_38.jpg", caption: "Community of believers", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_39.jpg", caption: "Joy of the Lord", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_40.jpg", caption: "Holy atmosphere", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_41.jpg", caption: "Praise and worship", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_42.jpg", caption: "Encounter night", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_43.jpg", caption: "Spiritual depth", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_44.jpg", caption: "Kingdom mandate", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_45.jpg", caption: "Heavenly sound", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_46.jpg", caption: "Prophetic gathering", w: 692, h: 1040 },
            { url: "/images/nexus/nexus_47.jpg", caption: "Faith in action", w: 720, h: 1080 },
            { url: "/images/nexus/nexus_48.jpg", caption: "Glory to glory", w: 1040, h: 692 },
            { url: "/images/nexus/nexus_49.jpg", caption: "Divine encounter", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_50.jpg", caption: "Spirit overflow", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_51.jpg", caption: "Kingdom convergence", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_52.jpg", caption: "Corporate blessing", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_53.jpg", caption: "Apostolic ministry", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_54.jpg", caption: "Worship and word", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_55.jpg", caption: "Nexus moment", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_56.jpg", caption: "Kingdom assembly", w: 720, h: 1080 },
            { url: "/images/nexus/nexus_57.jpg", caption: "Anointed worship", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_58.jpg", caption: "Prophetic moment", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_59.jpg", caption: "Gathering of saints", w: 898, h: 917 },
            { url: "/images/nexus/nexus_60.jpg", caption: "Nexus finale", w: 965, h: 792 }
        ]
    },
    {
        id: 'inwas',
        title: "INWAS — Day 4",
        description: "Powerful moments from INWAS Day 4 — impartation and encounter.",
        cover: "/images/inwas/Day 4 edited/_MGL2760.jpg",
        images: [
            { url: "/images/inwas/Day 4 edited/_MGL2746.jpg", caption: "Opening of Day 4", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2760.jpg", caption: "Ministry session", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2762.jpg", caption: "Prophetic encounter", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2763.jpg", caption: "Worship atmosphere", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2770.jpg", caption: "Spiritual intensity", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2770_1.jpg", caption: "Deep intercession", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2771.jpg", caption: "Apostolic mandate", w: 1600, h: 1469 },
            { url: "/images/inwas/Day 4 edited/_MGL2771_1.jpg", caption: "Kingdom authority", w: 1600, h: 1469 },
            { url: "/images/inwas/Day 4 edited/_MGL2773.jpg", caption: "Fire and glory", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2774.jpg", caption: "Holy communion", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2775.jpg", caption: "Corporate anointing", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2776.jpg", caption: "Prayer of faith", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2778.jpg", caption: "Prophetic alignment", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2779.jpg", caption: "Kingdom decree", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2785.jpg", caption: "Spirit-led worship", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2787.jpg", caption: "Divine presence", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2789.jpg", caption: "Atmosphere of heaven", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2790.jpg", caption: "Encounter and glory", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2794.jpg", caption: "Impartation service", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2797.jpg", caption: "Overflowing grace", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2798.jpg", caption: "Prophetic release", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2800.jpg", caption: "Corporate encounter", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2804.jpg", caption: "Spiritual breakthrough", w: 1067, h: 1600 },
            { url: "/images/inwas/Day 4 edited/_MGL2805.jpg", caption: "Kingdom convergence", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2808.jpg", caption: "Holy gathering", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2810.jpg", caption: "Deep worship", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2816.jpg", caption: "Apostolic grace", w: 1067, h: 1600 },
            { url: "/images/inwas/Day 4 edited/_MGL2823.jpg", caption: "Prophetic ministry", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2824.jpg", caption: "Glory atmosphere", w: 1600, h: 1067 },
            { url: "/images/inwas/Day 4 edited/_MGL2826.jpg", caption: "Heart of worship", w: 1600, h: 1143 },
            { url: "/images/inwas/Day 4 edited/_MGL2837.jpg", caption: "INWAS Day 4 finale", w: 1280, h: 1600 }
        ]
    }
];

// --- Components ---

const AlbumCard = ({ album, onClick, index, large = false }: { album: Album, onClick: () => void, index: number, large?: boolean }) => {
    // The cover is always one of the album's photos; use its real size for width/height.
    const coverImage = album.images.find((img) => img.url === album.cover);
    return (
    <motion.button
        type="button"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 3) * 0.08 }}
        onClick={onClick}
        className="group relative block h-full w-full overflow-hidden rounded-card bg-ink-800 text-left shadow-[var(--shadow-e2)]"
        aria-label={`Open album: ${album.title}, ${album.images.length} photos`}
    >
        <img
            src={album.cover}
            alt=""
            width={coverImage?.w ?? 800}
            height={coverImage?.h ?? 1000}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.04]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/20 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
            <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">{album.images.length} photos</span>
                <span className={`mt-2 block font-heading font-medium leading-tight tracking-[-0.03em] text-fg-strong ${large ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>{album.title}</span>
                <span className="mt-1.5 block max-w-sm text-sm text-fg line-clamp-2">{album.description}</span>
            </span>
            <span aria-hidden="true" className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg-strong transition-colors sm:inline-flex [@media(hover:hover)]:group-hover:bg-ivory-100 [@media(hover:hover)]:group-hover:text-ink-900">
                <ArrowUpRight size={18} />
            </span>
        </span>
    </motion.button>
    );
};

const Lightbox = ({ images, initialIndex, onClose }: { images: Image[], initialIndex: number, onClose: () => void }) => {
    const [index, setIndex] = useState(initialIndex);
    const closeRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const count = images.length;
    const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
    const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
    useScrollLock(true);

    // Keyboard: arrows move, Esc closes, Tab stays inside; focus returns to the photo that opened it.
    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowRight') next();
            else if (e.key === 'ArrowLeft') prev();
            else if (e.key === 'Tab' && panelRef.current) {
                const items = panelRef.current.querySelectorAll<HTMLElement>('button, a[href]');
                const first = items[0], last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        };
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('keydown', onKey); opener?.focus?.(); };
    }, [next, prev, onClose]);

    // Warm the next photo so swiping feels instant
    useEffect(() => {
        const img = new window.Image();
        img.src = images[(index + 1) % count].url;
    }, [index, images, count]);

    const current = images[index];
    const iconBtn = 'inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink-800/90 text-fg-strong ring-1 ring-white/10 hover:bg-plum-3';

    return (
        <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${index + 1} of ${count}: ${current.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="theme-dark fixed inset-0 z-[100] flex items-center justify-center !bg-ink-950/95 p-4"
            onClick={onClose}
        >
            <div className="absolute right-4 top-4 z-[110] flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                <a href={current.url} download={`new-wine-photo-${index + 1}.jpg`} className={iconBtn} aria-label="Download this photo">
                    <Download size={22} aria-hidden="true" />
                </a>
                <button ref={closeRef} type="button" onClick={onClose} className={iconBtn} aria-label="Close photo viewer">
                    <X size={24} aria-hidden="true" />
                </button>
            </div>

            <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} className={`${iconBtn} absolute left-3 z-[110] md:left-8`} aria-label="Previous photo">
                <ChevronLeft size={28} aria-hidden="true" />
            </button>

            <figure className="relative flex h-full max-h-[85vh] w-full max-w-5xl flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
                <motion.img
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(_, info) => {
                        if (info.offset.x < -50 || info.velocity.x < -500) next();
                        else if (info.offset.x > 50 || info.velocity.x > 500) prev();
                    }}
                    src={current.url}
                    alt={current.caption}
                    width={current.w}
                    height={current.h}
                    className="max-h-[75vh] w-auto cursor-grab touch-pan-y select-none rounded-panel object-contain active:cursor-grabbing"
                />
                <figcaption className="mt-5 text-center">
                    <span className="block text-lg font-bold text-fg-strong">{current.caption}</span>
                    <span className="mt-1 block text-sm text-fg-muted" aria-live="polite">{index + 1} of {count}</span>
                </figcaption>
            </figure>

            <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} className={`${iconBtn} absolute right-3 z-[110] md:right-8`} aria-label="Next photo">
                <ChevronRight size={28} aria-hidden="true" />
            </button>
        </motion.div>
    );
};

// Bring the top of the gallery back into view (below the fixed nav) when an album opens or closes,
// so visitors land on the album title instead of somewhere in the middle of the photos.
const scrollToGalleryTop = () => {
    const section = document.getElementById('gallery');
    if (!section) return;
    renderAllSections();
    const navOffset = window.innerWidth >= 640 ? 80 : 64;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - navOffset,
        behavior: reduceMotion ? 'auto' : 'smooth',
    });
};

const PhotoGrid = ({ album, onBack }: { album: Album, onBack: () => void }) => {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    return (
        <div className="w-full">
            {/* Sticky Header with Back Button (offset clears the fixed nav) */}
            <div className="sticky top-16 sm:top-20 z-30 py-3 -mx-5 px-5 bg-gradient-to-b from-ink-950 via-ink-950/95 to-transparent mb-4">
                <button type="button" onClick={onBack} className="btn btn-secondary bg-ink-950/90">
                    <MoveLeft size={16} aria-hidden="true" />
                    Back to albums
                </button>
            </div>

            <div className="mb-12">
                <h2 id="gallery-title" className="h-display mb-4">{album.title}</h2>
                <p className="text-fg-muted text-lg">{album.description}</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {album.images.map((img: Image, i: number) => (
                    <motion.button
                        type="button"
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.05 }}
                        className="relative group block w-full break-inside-avoid cursor-zoom-in rounded-panel overflow-hidden bg-ink-800"
                        onClick={() => setLightboxIndex(i)}
                        aria-label={`Open photo: ${img.caption}`}
                    >
                        <img
                            src={img.url}
                            alt={img.caption}
                            width={img.w}
                            height={img.h}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-black/0 [@media(hover:hover)]:group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                            <Maximize2 className="text-white drop-shadow-lg" aria-hidden="true" />
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Second way back at the end of the album, so long albums don't need scrolling up */}
            <div className="mt-10 flex justify-center">
                <button type="button" onClick={onBack} className="btn btn-secondary bg-ink-950/90">
                    <MoveLeft size={16} aria-hidden="true" />
                    Back to albums
                </button>
            </div>

            {/* Rendered into <body>: the section uses content-visibility, which would otherwise confine a fixed overlay to it */}
            {typeof document !== 'undefined' &&
                createPortal(
                    <AnimatePresence>
                        {lightboxIndex !== null && (
                            <Lightbox
                                images={album.images}
                                initialIndex={lightboxIndex}
                                onClose={() => setLightboxIndex(null)}
                            />
                        )}
                    </AnimatePresence>,
                    document.body,
                )}
        </div>
    );
};

const ROW = 3;

/** Bento placement for the first three albums: one big crop, two stacked beside it. */
const BENTO = ['lg:col-span-7 lg:row-span-2', 'lg:col-span-5', 'lg:col-span-5'];

const Gallery = () => {
    const [activeAlbum, setActiveAlbum] = useState<Album | null>(null);
    const [showAll, setShowAll] = useState(false);
    const featured = albums.slice(0, ROW);
    const rest = albums.slice(ROW);
    const open = (album: Album) => { setActiveAlbum(album); scrollToGalleryTop(); };

    return (
        <section id="gallery" aria-labelledby="gallery-title" className="theme-dark section-y scroll-mt-16 bg-ink-950">
            <div className="container-x">
                <AnimatePresence mode="wait">
                    {!activeAlbum ? (
                        <motion.div key="albums" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div className="max-w-3xl">
                                    <p className="eyebrow">Gallery</p>
                                    <h2 id="gallery-title" className="h-display mt-5">
                                        Moments from our <em>gatherings</em>
                                    </h2>
                                </div>
                                {rest.length > 0 && (
                                    <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-secondary self-start lg:self-auto" aria-expanded={showAll}>
                                        {showAll ? 'Show fewer' : `See all ${albums.length} albums`}
                                    </button>
                                )}
                            </div>

                            {/* Phones: a swipeable row. Larger screens: a bento of big crops. */}
                            <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-12 lg:grid-rows-[17rem_17rem]">
                                {featured.map((album, index) => (
                                    <li key={album.id} className={`aspect-[4/5] w-[80%] shrink-0 snap-start sm:aspect-auto sm:h-80 sm:w-auto lg:h-auto ${index === 0 ? 'sm:col-span-2' : ''} ${BENTO[index]}`}>
                                        <AlbumCard album={album} index={index} large={index === 0} onClick={() => open(album)} />
                                    </li>
                                ))}
                            </ul>
                            {showAll && (
                                <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                                    {rest.map((album, index) => (
                                        <li key={album.id} className="h-80 lg:h-96">
                                            <AlbumCard album={album} index={index} onClick={() => open(album)} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <PhotoGrid album={activeAlbum} onBack={() => { setActiveAlbum(null); scrollToGalleryTop(); }} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Gallery;
