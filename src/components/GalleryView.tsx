import React, { useState, useEffect } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  SlidersHorizontal, 
  Grid3X3, 
  Grid2X2, 
  LayoutGrid, 
  Play, 
  Pause, 
  Search, 
  Filter, 
  Maximize2,
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface GalleryViewProps {
  onClose: () => void;
}

interface ImageItem {
  src: string;
  title: string;
  category: 'Worship' | 'Prophetic' | 'Encounters' | 'Community' | 'Sanctuary';
}

const images: ImageItem[] = [
  { src: "church_spiritual_worship.png", title: "Spiritual Worship Atmosphere", category: "Worship" },
  { src: "community_crowd_blue.jpg", title: "Community Gathering", category: "Community" },
  { src: "community_joy.jpg", title: "Joy of the Fellowship", category: "Community" },
  { src: "dove.png", title: "Outpouring Symbol", category: "Encounters" },
  { src: "faith_image_raw.jpg", title: "Atmosphere of Faith", category: "Worship" },
  { src: "gallery_new_1.jpg", title: "Prophetic Service Assembly", category: "Prophetic" },
  { src: "gallery_new_2.jpg", title: "Kingdom Equipping Session", category: "Prophetic" },
  { src: "gallery_new_3.jpg", title: "Apostolic Altar Call", category: "Prophetic" },
  { src: "global-theme-bg.jpg", title: "Global Mandate Theme", category: "Sanctuary" },
  { src: "glory_wisdom_surge.png", title: "Glory & Wisdom Surge", category: "Encounters" },
  { src: "healing_streams.png", title: "Healing Streams Service", category: "Encounters" },
  { src: "healing_streams_v2.jpg", title: "Streams of Healing Night", category: "Encounters" },
  { src: "logo-backdrop.jpeg", title: "Spirit Agency Emblem", category: "Sanctuary" },
  { src: "moment_1.jpg", title: "Sacred Encounter", category: "Worship" },
  { src: "moment_2.jpg", title: "Deep Intercession", category: "Worship" },
  { src: "moment_3.jpg", title: "Surrender in Worship", category: "Worship" },
  { src: "moment_4.jpg", title: "Praise & Thanksgiving", category: "Worship" },
  { src: "moment_5.jpg", title: "Altar Worship Moment", category: "Worship" },
  { src: "new_dove.jpg", title: "Holy Spirit Symbolism", category: "Encounters" },
  { src: "nwsots_logo.jpeg", title: "NWSOTS Ministry Crest", category: "Sanctuary" },
  { src: "prophetic_apostle_close.jpg", title: "Apostle Babs Adewunmi", category: "Prophetic" },
  { src: "prophetic_apostle_med.jpg", title: "Apostle Babs Adewunmi Ministering", category: "Prophetic" },
  { src: "prophetic_impartation.jpg", title: "Prophetic Impartation Service", category: "Prophetic" },
  { src: "prophetic_men.jpg", title: "Men of Valor Intercession", category: "Community" },
  { src: "prophetic_oil.jpg", title: "Anointing Oil Consecration", category: "Prophetic" },
  { src: "prophetic_preacher_sepia.jpg", title: "Proclaiming the Word", category: "Prophetic" },
  { src: "prophetic_speaker_1.jpg", title: "Guest Minister Address", category: "Prophetic" },
  { src: "sanctuary_aerial_1782738809507.jpg", title: "Sanctuary Aerial Perspective", category: "Sanctuary" },
  { src: "spirit_school_hero_1782738336338.jpg", title: "School of the Spirit Assembly", category: "Community" },
  { src: "spiritual-background.jpg", title: "Spiritual Presence Backdrop", category: "Encounters" },
  { src: "spiritual_encounter_1782738842581.jpg", title: "Glory Realm Encounter", category: "Encounters" },
  { src: "vision_surge.png", title: "Prophetic Vision Surge", category: "Encounters" },
  { src: "worship_choir.jpg", title: "Praise & Worship Choir", category: "Worship" },
  { src: "worship_man_brown_shirt.jpg", title: "Fervent Prayer Encounter", category: "Worship" },
  { src: "worship_man_brown_shirt_2.jpg", title: "Deep Worship Atmosphere", category: "Worship" },
  { src: "worship_prayer_group.jpg", title: "Corporate Intercessory Surge", category: "Community" },
  { src: "worship_purple_intense.jpg", title: "Intense Glory Worship", category: "Worship" },
  { src: "worship_singer.jpg", title: "Lead Worship Minister", category: "Worship" },
  { src: "worship_singer_2.jpg", title: "Praise Leader", category: "Worship" },
  { src: "worship_woman.jpg", title: "Worshipper in Devotion", category: "Worship" },
  { src: "worship_woman_floral.jpg", title: "Heart of Worship", category: "Worship" },
  { src: "worship_woman_glasses.jpg", title: "Intercessor in Devotion", category: "Worship" },
  { src: "worship_woman_white_shirt.jpg", title: "Atmosphere of Praise", category: "Worship" }
];

const categories = ['All', 'Worship', 'Prophetic', 'Encounters', 'Community', 'Sanctuary'] as const;
type Category = typeof categories[number];

export function GalleryView({ onClose }: GalleryViewProps) {
  // Archive Settings State
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [columns, setColumns] = useState<2 | 3 | 4 | 5>(4);
  const [aspectRatio, setAspectRatio] = useState<'masonry' | 'square' | 'video'>('masonry');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  
  // Lightbox & Slideshow State
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideshowSpeed, setSlideshowSpeed] = useState<number>(3000);

  // Filtered dataset
  const filteredImages = images.filter(img => {
    const matchesCategory = selectedCategory === 'All' || img.category === selectedCategory;
    const matchesSearch = img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          img.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Slideshow auto-advance effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setSelectedIndex(prev => {
          if (prev === null) return 0;
          return (prev + 1) % filteredImages.length;
        });
      }, slideshowSpeed);
    }
    return () => clearInterval(timer);
  }, [isPlaying, slideshowSpeed, filteredImages.length]);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    setIsPlaying(false);
  };
  
  const nextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedIndex !== null && filteredImages.length > 0) {
      setSelectedIndex((selectedIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedIndex !== null && filteredImages.length > 0) {
      setSelectedIndex((selectedIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  const resetSettings = () => {
    setSelectedCategory('All');
    setColumns(4);
    setAspectRatio('masonry');
    setSearchQuery('');
    setIsPlaying(false);
    setSlideshowSpeed(3000);
  };

  // Grid styling dynamic maps
  const columnClasses = {
    2: 'columns-1 sm:columns-2 gap-6 space-y-6',
    3: 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6',
    4: 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6',
    5: 'columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4'
  };

  const gridFlexClasses = {
    2: 'grid grid-cols-1 sm:grid-cols-2 gap-6',
    3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
    4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    5: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'
  };

  return (
    <div className="min-h-screen bg-black text-white relative z-50 flex flex-col selection:bg-[#DFB15B]/30 selection:text-[#DFB15B]">
      
      {/* 1. Header & Navigation Controls */}
      <header className="sticky top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-xl border-b border-white/10 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand & Stats */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-heading font-medium text-[#DFB15B] tracking-tight">Visual Archive</h1>
                <span className="bg-[#DFB15B]/10 text-[#DFB15B] text-[10px] font-sans font-bold px-2 py-0.5 rounded-full border border-[#DFB15B]/20">
                  {filteredImages.length} Photos
                </span>
              </div>
              <p className="text-xs text-white/40 hidden sm:block">Kingdom apostolic & prophetic media repository</p>
            </div>

            <button 
              onClick={onClose}
              className="p-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all md:hidden border border-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Input & Settings Toggle */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search photos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/90 border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#DFB15B] transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Controls Bar Toggle */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2.5 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                showSettings 
                  ? 'bg-[#DFB15B] text-black border-[#DFB15B] shadow-lg' 
                  : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
              }`}
              title="Archive Settings"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>

            {/* Slideshow Button */}
            <button
              onClick={() => {
                if (filteredImages.length > 0) {
                  setSelectedIndex(0);
                  setIsPlaying(true);
                }
              }}
              className="p-2.5 bg-[#DFB15B]/10 hover:bg-[#DFB15B]/20 text-[#DFB15B] border border-[#DFB15B]/30 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              title="Start Slideshow"
            >
              <Play className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">Slideshow</span>
            </button>

            {/* Desktop Close */}
            <button 
              onClick={onClose}
              className="hidden md:flex items-center gap-2 p-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              Close
            </button>
          </div>
        </div>

        {/* 2. Interactive Archive Settings Panel (Expandable) */}
        {showSettings && (
          <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in text-xs">
            
            {/* Setting 1: Category Filter */}
            <div className="space-y-2">
              <label className="text-white/40 uppercase tracking-widest font-sans font-bold flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#DFB15B]" />
                Category Filter
              </label>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#DFB15B] text-black font-bold shadow-md'
                        : 'bg-zinc-900 text-white/70 hover:bg-zinc-800 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Setting 2: Grid Column Count */}
            <div className="space-y-2">
              <label className="text-white/40 uppercase tracking-widest font-sans font-bold flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5 text-[#DFB15B]" />
                Grid Columns ({columns})
              </label>
              <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-full border border-white/5 w-max">
                {([2, 3, 4, 5] as const).map((num) => (
                  <button
                    key={num}
                    onClick={() => setColumns(num)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all cursor-pointer ${
                      columns === num
                        ? 'bg-[#DFB15B] text-black shadow-md'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Setting 3: Aspect Ratio Mode */}
            <div className="space-y-2">
              <label className="text-white/40 uppercase tracking-widest font-sans font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#DFB15B]" />
                Photo Framing
              </label>
              <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-full border border-white/5 w-max">
                <button
                  onClick={() => setAspectRatio('masonry')}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                    aspectRatio === 'masonry' ? 'bg-[#DFB15B] text-black' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Masonry
                </button>
                <button
                  onClick={() => setAspectRatio('square')}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                    aspectRatio === 'square' ? 'bg-[#DFB15B] text-black' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Square (1:1)
                </button>
                <button
                  onClick={() => setAspectRatio('video')}
                  className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
                    aspectRatio === 'video' ? 'bg-[#DFB15B] text-black' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Cinematic (16:9)
                </button>
              </div>
            </div>

            {/* Setting 4: Slideshow Speed & Reset */}
            <div className="space-y-2 flex flex-col justify-between">
              <label className="text-white/40 uppercase tracking-widest font-sans font-bold flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-[#DFB15B]" />
                Slideshow Speed ({slideshowSpeed / 1000}s)
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-full border border-white/5">
                  {[2000, 3000, 5000].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setSlideshowSpeed(speed)}
                      className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                        slideshowSpeed === speed ? 'bg-[#DFB15B] text-black' : 'text-white/50 hover:text-white'
                      }`}
                    >
                      {speed / 1000}s
                    </button>
                  ))}
                </div>

                <button
                  onClick={resetSettings}
                  className="p-2 text-white/40 hover:text-[#DFB15B] transition-colors flex items-center gap-1 cursor-pointer"
                  title="Reset all settings to default"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

          </div>
        )}
      </header>

      {/* 3. Category Bar (Quick Pills) */}
      {!showSettings && (
        <div className="bg-zinc-950/60 border-b border-white/5 px-6 py-2.5 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-white/30 mr-2 shrink-0">Filter:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1 rounded-full text-xs font-sans transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#DFB15B] text-black font-bold shadow'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Gallery Photo Display */}
      <main className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full">
        {filteredImages.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-white/30 border border-white/10">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-heading font-medium text-white/80">No photos match your filter</h3>
            <p className="text-xs text-white/40 max-w-md mx-auto">Try clearing search terms or changing your category selection.</p>
            <button
              onClick={resetSettings}
              className="px-6 py-2.5 bg-[#DFB15B] text-black font-bold rounded-full text-xs uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : aspectRatio === 'masonry' ? (
          /* Masonry Layout */
          <div className={columnClasses[columns]}>
            {filteredImages.map((img, i) => (
              <div 
                key={`${img.src}-${i}`} 
                className="relative group cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition-all duration-500 hover:border-[#DFB15B]/50 hover:shadow-2xl hover:shadow-[#DFB15B]/10"
                onClick={() => openLightbox(i)}
              >
                <img 
                  src={`/gallery/${img.src}`} 
                  alt={img.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gradient Info Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-[#DFB15B]">
                    {img.category}
                  </span>
                  <h4 className="text-sm font-heading font-medium text-white mt-0.5">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Aspect-Fixed Grid (Square or Video) */
          <div className={gridFlexClasses[columns]}>
            {filteredImages.map((img, i) => (
              <div 
                key={`${img.src}-${i}`} 
                className={`relative group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition-all duration-500 hover:border-[#DFB15B]/50 hover:shadow-2xl hover:shadow-[#DFB15B]/10 ${
                  aspectRatio === 'square' ? 'aspect-square' : 'aspect-video'
                }`}
                onClick={() => openLightbox(i)}
              >
                <img 
                  src={`/gallery/${img.src}`} 
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-[#DFB15B]">
                    {img.category}
                  </span>
                  <h4 className="text-xs font-heading font-medium text-white mt-0.5 truncate">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 5. Lightbox Modal with Slideshow & Fullscreen Controls */}
      {selectedIndex !== null && filteredImages[selectedIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Control Bar in Lightbox */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-50 pointer-events-none">
            {/* Photo Info */}
            <div className="pointer-events-auto bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-3">
              <span className="text-[10px] font-sans uppercase font-bold text-[#DFB15B] tracking-wider">
                {filteredImages[selectedIndex].category}
              </span>
              <span className="text-white/30">•</span>
              <span className="text-xs font-medium text-white max-w-xs truncate">
                {filteredImages[selectedIndex].title}
              </span>
              <span className="text-white/30">•</span>
              <span className="text-xs font-sans text-white/50">
                {selectedIndex + 1} / {filteredImages.length}
              </span>
            </div>

            {/* Action buttons */}
            <div className="pointer-events-auto flex items-center gap-3">
              {/* Play/Pause Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlaying(!isPlaying);
                }}
                className={`p-3 rounded-full border transition-all cursor-pointer ${
                  isPlaying 
                    ? 'bg-[#DFB15B] text-black border-[#DFB15B]' 
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                }`}
                title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              </button>

              {/* Close Button */}
              <button 
                className="p-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-white transition-colors cursor-pointer"
                onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                title="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/20 border border-white/10 rounded-full text-white z-50 transition-all cursor-pointer hidden md:block"
            onClick={prevImage}
            title="Previous Photo"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button 
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/20 border border-white/10 rounded-full text-white z-50 transition-all cursor-pointer hidden md:block"
            onClick={nextImage}
            title="Next Photo"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Main Image Display */}
          <div className="relative max-w-6xl max-h-[82vh] w-full flex items-center justify-center">
            <img 
              src={`/gallery/${filteredImages[selectedIndex].src}`}
              alt={filteredImages[selectedIndex].title}
              className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/15 transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Mobile Bottom Navigation */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 md:hidden z-50">
            <button className="p-4 bg-white/10 border border-white/10 rounded-full text-white" onClick={prevImage}>
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-xs text-white/70 font-sans font-bold bg-black/60 px-4 py-2 rounded-full border border-white/10">
              {selectedIndex + 1} / {filteredImages.length}
            </span>
            <button className="p-4 bg-white/10 border border-white/10 rounded-full text-white" onClick={nextImage}>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

