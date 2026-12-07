import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, MoveLeft, Download } from 'lucide-react';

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

const AlbumCard = ({ album, onClick, index }: { album: Album, onClick: () => void, index: number }) => {
    // The cover is always one of the album's photos; use its real size for width/height.
    const coverImage = album.images.find((img) => img.url === album.cover);
    return (
    <motion.button
        type="button"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: Math.min(index, 3) * 0.08 }}
        onClick={onClick}
        className="group relative block w-full text-left rounded-card"
        aria-label={`Open album: ${album.title}, ${album.images.length} photos`}
    >
        <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-night-900 border border-lilac-300/10 [@media(hover:hover)]:group-hover:border-lilac-300/40 transition-colors">
            <img
                src={album.cover}
                alt=""
                width={coverImage?.w ?? 800}
                height={coverImage?.h ?? 1000}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-transparent flex flex-col justify-end p-6">
                <p className="eyebrow mb-2">{album.images.length} photos</p>
                <h3 className="font-heading text-2xl font-medium text-lilac-100 mb-1 leading-tight">{album.title}</h3>
                <p className="text-mauve-300 text-sm line-clamp-2">{album.description}</p>
            </div>
        </div>
    </motion.button>
    );
};

const Lightbox = ({ images, initialIndex, onClose }: { images: Image[], initialIndex: number, onClose: () => void }) => {
    const [index, setIndex] = useState(initialIndex);

    const next = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prev = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleDownload = async (e: React.MouseEvent) => {
        e.stopPropagation();
        const imageUrl = images[index].url;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `new-wine-sots-${index + 1}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            const link = document.createElement('a');
            link.href = imageUrl;
            link.download = 'image.jpg';
            link.click();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-night-950/95 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="absolute top-6 right-6 z-[110] flex items-center gap-4">
                <button
                    onClick={handleDownload}
                    className="text-white/50 hover:text-lilac-300 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
                    title="Download Image"
                >
                    <Download size={28} />
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="text-white/50 hover:text-white transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
                >
                    <X size={32} />
                </button>
            </div>

            <button
                onClick={prev}
                className="absolute left-4 md:left-8 z-[110] text-white/50 hover:text-lilac-300 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
            >
                <ChevronLeft size={48} />
            </button>

            <div
                className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center pointer-events-none"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative w-full h-full flex items-center justify-center pointer-events-auto touch-none">
                    <motion.img
                        key={index}
                        initial={{ opacity: 0, x: 50, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30
                        }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.8}
                        onDragEnd={(_, info) => {
                            const swipeThreshold = 50;
                            const velocityThreshold = 500;

                            if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
                                next();
                            } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
                                prev();
                            }
                        }}
                        whileTap={{ cursor: 'grabbing' }}
                        src={images[index].url}
                        alt={images[index].caption}
                        className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl cursor-grab active:cursor-grabbing select-none"
                    />
                </div>
                <p className="mt-6 text-white text-lg font-medium tracking-wide">
                    {images[index].caption}
                </p>
                <p className="text-white/30 text-sm mt-2">
                    {index + 1} / {images.length}
                </p>
            </div>

            <button
                onClick={next}
                className="absolute right-4 md:right-8 z-[110] text-white/50 hover:text-lilac-300 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
            >
                <ChevronRight size={48} />
            </button>
        </motion.div>
    );
};

// Bring the top of the gallery back into view (below the fixed nav) when an album opens or closes,
// so visitors land on the album title instead of somewhere in the middle of the photos.
const scrollToGalleryTop = () => {
    const section = document.getElementById('gallery');
    if (!section) return;
    const navOffset = 100;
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
            <div className="sticky top-24 sm:top-28 z-30 py-4 -mx-4 px-4 bg-gradient-to-b from-night-950 via-night-950/95 to-transparent mb-4">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 bg-night-900/80 border border-plum-600/50 hover:bg-lilac-300 hover:text-night-950 text-lilac-200 px-4 py-2 rounded-full transition-all duration-300 uppercase text-xs font-black tracking-widest shadow-lg hover:shadow-lilac-300/20 active:scale-95 group"
                >
                    <MoveLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Albums
                </button>
            </div>

            <div className="mb-12">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4">{album.title}</h2>
                <p className="text-mauve-300 text-lg">{album.description}</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {album.images.map((img: Image, i: number) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="relative group break-inside-avoid cursor-zoom-in rounded-xl overflow-hidden bg-night-900"
                        onClick={() => setLightboxIndex(i)}
                    >
                        <img
                            src={img.url}
                            alt={img.caption}
                            width={img.w}
                            height={img.h}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <Maximize2 className="text-white drop-shadow-lg" />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Second way back at the end of the album, so long albums don't need scrolling up */}
            <div className="mt-10 flex justify-center">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 bg-night-900/80 border border-plum-600/50 hover:bg-lilac-300 hover:text-night-950 text-lilac-200 px-4 py-2 rounded-full transition-all duration-300 uppercase text-xs font-black tracking-widest shadow-lg hover:shadow-lilac-300/20 active:scale-95 group"
                >
                    <MoveLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Albums
                </button>
            </div>

            <AnimatePresence>
                {lightboxIndex !== null && (
                    <Lightbox
                        images={album.images}
                        initialIndex={lightboxIndex}
                        onClose={() => setLightboxIndex(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

const ROW = 3;

const Gallery = () => {
    const [activeAlbum, setActiveAlbum] = useState<Album | null>(null);
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? albums : albums.slice(0, ROW);

    return (
        <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    {!activeAlbum ? (
                        <motion.div key="albums" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
                                <div className="max-w-2xl">
                                    <p className="eyebrow">Gallery</p>
                                    <h2 id="gallery-title" className="mt-3 font-heading font-medium text-3xl sm:text-4xl lg:text-5xl text-lilac-100 tracking-tight leading-[1.1]">
                                        Moments from our gatherings
                                    </h2>
                                </div>
                                {albums.length > ROW && (
                                    <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-secondary self-start sm:self-auto" aria-expanded={showAll}>
                                        {showAll ? 'Show fewer' : `See all ${albums.length} albums`}
                                    </button>
                                )}
                            </div>

                            <div className={showAll
                                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                                : 'flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible'}>
                                {visible.map((album, index) => (
                                    <div key={album.id} className={showAll ? '' : 'w-[78%] shrink-0 snap-start sm:w-auto'}>
                                        <AlbumCard
                                            album={album}
                                            index={index}
                                            onClick={() => { setActiveAlbum(album); scrollToGalleryTop(); }}
                                        />
                                    </div>
                                ))}
                            </div>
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
