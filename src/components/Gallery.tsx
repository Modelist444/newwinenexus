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
    count: number;
    images: Image[];
}

const albums: Album[] = [
    {
        id: 'worship',
        title: "Worship & Encounter",
        description: "Deep moments of intimacy and high praise.",
        cover: "/images/gallery/worship_woman.jpg",
        count: 15,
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
        count: 9,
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
        count: 4,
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
        count: 59,
        images: [
            { url: "/images/nexus/nexus_2.jpg", caption: "Worship atmosphere", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_3.jpg", caption: "Glory in the house", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_4.jpg", caption: "Ministry moment", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_5.jpg", caption: "Kingdom convergence", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_6.jpg", caption: "Prophetic release", w: 1080, h: 771 },
            { url: "/images/nexus/nexus_7.jpg", caption: "Fire on the altar", w: 1080, h: 720 },
            { url: "/images/nexus/nexus_8.jpg", caption: "Deep encounter", w: 1000, h: 750 },
            { url: "/images/nexus/nexus_9.jpg", caption: "Spirit-led worship", w: 1000, h: 750 },
            { url: "/images/nexus/nexus_10.jpg", caption: "The presence of God", w: 2560, h: 1828 },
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
        count: 31,
        images: [
            { url: "/images/inwas/Day 4 edited/_MGL2746.jpg", caption: "Opening of Day 4", w: 4386, h: 3133 },
            { url: "/images/inwas/Day 4 edited/_MGL2760.jpg", caption: "Ministry session", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2762.jpg", caption: "Prophetic encounter", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2763.jpg", caption: "Worship atmosphere", w: 4566, h: 3262 },
            { url: "/images/inwas/Day 4 edited/_MGL2770.jpg", caption: "Spiritual intensity", w: 4099, h: 2928 },
            { url: "/images/inwas/Day 4 edited/_MGL2770_1.jpg", caption: "Deep intercession", w: 4099, h: 2928 },
            { url: "/images/inwas/Day 4 edited/_MGL2771.jpg", caption: "Apostolic mandate", w: 3906, h: 3587 },
            { url: "/images/inwas/Day 4 edited/_MGL2771_1.jpg", caption: "Kingdom authority", w: 3906, h: 3587 },
            { url: "/images/inwas/Day 4 edited/_MGL2773.jpg", caption: "Fire and glory", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2774.jpg", caption: "Holy communion", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2775.jpg", caption: "Corporate anointing", w: 5158, h: 3684 },
            { url: "/images/inwas/Day 4 edited/_MGL2776.jpg", caption: "Prayer of faith", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2778.jpg", caption: "Prophetic alignment", w: 4390, h: 3135 },
            { url: "/images/inwas/Day 4 edited/_MGL2779.jpg", caption: "Kingdom decree", w: 4833, h: 3452 },
            { url: "/images/inwas/Day 4 edited/_MGL2785.jpg", caption: "Spirit-led worship", w: 4963, h: 3545 },
            { url: "/images/inwas/Day 4 edited/_MGL2787.jpg", caption: "Divine presence", w: 5058, h: 3613 },
            { url: "/images/inwas/Day 4 edited/_MGL2789.jpg", caption: "Atmosphere of heaven", w: 4501, h: 3215 },
            { url: "/images/inwas/Day 4 edited/_MGL2790.jpg", caption: "Encounter and glory", w: 4568, h: 3263 },
            { url: "/images/inwas/Day 4 edited/_MGL2794.jpg", caption: "Impartation service", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2797.jpg", caption: "Overflowing grace", w: 3942, h: 2816 },
            { url: "/images/inwas/Day 4 edited/_MGL2798.jpg", caption: "Prophetic release", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2800.jpg", caption: "Corporate encounter", w: 4971, h: 3551 },
            { url: "/images/inwas/Day 4 edited/_MGL2804.jpg", caption: "Spiritual breakthrough", w: 3840, h: 5760 },
            { url: "/images/inwas/Day 4 edited/_MGL2805.jpg", caption: "Kingdom convergence", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2808.jpg", caption: "Holy gathering", w: 4324, h: 3089 },
            { url: "/images/inwas/Day 4 edited/_MGL2810.jpg", caption: "Deep worship", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2816.jpg", caption: "Apostolic grace", w: 3840, h: 5760 },
            { url: "/images/inwas/Day 4 edited/_MGL2823.jpg", caption: "Prophetic ministry", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2824.jpg", caption: "Glory atmosphere", w: 5760, h: 3840 },
            { url: "/images/inwas/Day 4 edited/_MGL2826.jpg", caption: "Heart of worship", w: 4664, h: 3331 },
            { url: "/images/inwas/Day 4 edited/_MGL2837.jpg", caption: "INWAS Day 4 finale", w: 3840, h: 4800 }
        ]
    }
];

// --- Components ---

const AlbumCard = ({ album, onClick, index }: { album: Album, onClick: () => void, index: number }) => {
    // The cover is always one of the album's photos; use its real size for width/height.
    const coverImage = album.images.find((img) => img.url === album.cover);
    return (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -10 }}
        onClick={onClick}
        className="group relative cursor-pointer break-inside-avoid"
    >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900 border border-white/10 group-hover:border-amber-500/50 transition-colors">
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
            <img
                src={album.cover}
                alt={album.title}
                width={coverImage?.w ?? 800}
                height={coverImage?.h ?? 1000}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay Info */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 z-20 flex flex-col justify-end p-6">
                <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-2">{album.count} Photos</p>
                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">{album.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2">{album.description}</p>
            </div>
        </div>
    </motion.div>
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
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="absolute top-6 right-6 z-[110] flex items-center gap-4">
                <button
                    onClick={handleDownload}
                    className="text-white/50 hover:text-amber-500 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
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
                className="absolute left-4 md:left-8 z-[110] text-white/50 hover:text-amber-500 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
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
                className="absolute right-4 md:right-8 z-[110] text-white/50 hover:text-amber-500 transition-colors p-2 bg-black/20 rounded-full hover:bg-white/10"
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
            <div className="sticky top-24 sm:top-28 z-30 py-4 -mx-4 px-4 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-transparent backdrop-blur-sm mb-4">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 bg-slate-900/80 border border-slate-700/50 hover:bg-amber-500 hover:text-slate-950 text-slate-300 px-4 py-2 rounded-full transition-all duration-300 uppercase text-xs font-black tracking-widest shadow-lg hover:shadow-amber-500/20 active:scale-95 group"
                >
                    <MoveLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Albums
                </button>
            </div>

            <div className="mb-12">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4">{album.title}</h2>
                <p className="text-slate-400 text-lg">{album.description}</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {album.images.map((img: Image, i: number) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="relative group break-inside-avoid cursor-zoom-in rounded-xl overflow-hidden bg-slate-900"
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
                    className="flex items-center gap-2 bg-slate-900/80 border border-slate-700/50 hover:bg-amber-500 hover:text-slate-950 text-slate-300 px-4 py-2 rounded-full transition-all duration-300 uppercase text-xs font-black tracking-widest shadow-lg hover:shadow-amber-500/20 active:scale-95 group"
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

const Gallery = () => {
    const [activeAlbum, setActiveAlbum] = useState<any | null>(null);

    return (
        <section id="gallery" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <AnimatePresence mode="wait">
                    {!activeAlbum ? (
                        <motion.div
                            key="albums"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="text-center mb-20">
                                <p className="text-amber-500 font-medium tracking-widest uppercase text-xs mb-6">Our Visual Journey</p>
                                <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-tight pb-2">
                                    <span>Captured</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-600 to-amber-500">Moments</span>
                                </h2>
                                <p className="text-slate-500 text-xl font-light leading-relaxed italic max-w-2xl mx-auto">
                                    "Beholding His glory as in a mirror, we are being transformed."
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {albums.map((album, index) => (
                                    <AlbumCard
                                        key={album.id}
                                        album={album}
                                        index={index}
                                        onClick={() => { setActiveAlbum(album); scrollToGalleryTop(); }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="grid"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <PhotoGrid album={activeAlbum} onBack={() => { setActiveAlbum(null); scrollToGalleryTop(); }} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Gallery;
