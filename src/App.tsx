import React, { useState, useEffect, useRef } from 'react';
import {
  Flame,
  Play,
  Calendar,
  MapPin,
  ExternalLink,
  Lock,
  Copy,
  Check,
  Mail,
  Phone,
  Video,
  MessageSquare,
  Compass,
  Heart,
  Info,
  Globe,
  DollarSign,
  Youtube,
  Send,
  Menu,
  X,
  ChevronDown,
  Award,
  ArrowUpRight,
  ShieldCheck,
  Users,
  ImageIcon
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import Gallery from './components/Gallery';

import {
  CHURCH_EVENTS,
  SERMONS,
  BANK_ACCOUNTS,
  PROPHETIC_DECLARATIONS,
  CONTACTS
} from './data/churchData';

import { SermonCard } from './components/SermonCard';
import { EventCard } from './components/EventCard';
import { DeclarationCard } from './components/DeclarationCard';
import { ScrollSplitCard } from './components/ui/scroll-split-card';
import { BankDetails } from './components/BankDetails';
import { ContactForm } from './components/ContactForm';
import { LandMap } from './components/LandMap';
import { CountUp } from './components/CountUp';
import { InteractiveBible3D } from './components/InteractiveBible3D';
import { Sermon } from './types';
import { LetterCascade } from './components/LetterCascade';
import { LocationMap } from './components/LocationMap';
import { LandProjectShowcase } from './components/LandProjectShowcase';

// Premium high-res generated visual assets
import SpiritualEncounterImage from './assets/images/spiritual_encounter_1782738842581.jpg';
const SanctuaryImage = "/newwine-nexus1.jpeg";

// Background video, resized by Cloudinary to 1280x720 (about 0.6 MB instead of the 50 MB 4K original).
// The poster is the first frame of the same video, served by Cloudinary as a JPEG.
const BG_VIDEO_URL = "https://res.cloudinary.com/dishitjng/video/upload/q_auto,w_1280,c_scale,vc_h264/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4";
const BG_POSTER_URL = "https://res.cloudinary.com/dishitjng/video/upload/so_0,w_1280,c_scale,q_auto/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'weekly' | 'special'>('all');
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sermonCloseRef = useRef<HTMLButtonElement>(null);
  // Visitor's "reduce motion" setting: no autoplaying background video, no smooth scrolling.
  const prefersReducedMotion = useReducedMotion() ?? false;

  // Sermon player: Esc closes it, the page behind stops scrolling, focus moves to the
  // close button and returns to the button that opened the player.
  useEffect(() => {
    if (!selectedSermon) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    sermonCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSermon(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [selectedSermon]);

  // Monitor scroll for capsule navigation transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize intersection observers for high-end reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('live/')) {
      const id = url.split('live/')[1]?.split('?')[0];
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    }
    return url;
  };

  const filteredEvents = CHURCH_EVENTS.filter((evt) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'weekly') return evt.type === 'weekly';
    if (activeTab === 'special') return evt.type === 'monthly' || evt.type === 'annual' || evt.type === 'bi-annual';
    return true;
  });



  return (
    <div className="min-h-screen bg-transparent text-white font-body relative overflow-x-hidden selection:bg-[#F2B8C0]/20 selection:text-[#F2B8C0]">
      {/* Global Fixed Background Asset */}
      <div className="fixed inset-0 -z-10 pointer-events-none bg-[#0D0A22]">
          {/* Base Layer: The moving Jesus video */}
          <video
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            poster={BG_POSTER_URL}
            className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-[0.65] saturate-[0.75] scale-105"
          >
            <source src={BG_VIDEO_URL} type="video/mp4" />
          </video>

          {/* Overlay Layer: Subtle backdrop texture blended into midnight indigo */}
          <img
            src="/logo-backdrop.jpeg"
            alt="Global Backdrop"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-soft-light filter brightness-[0.7] scale-105"
          />

          {/* Top shade & periwinkle glass tint from colorrr */}
          <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#0D0828]/85 to-[#0D0828]/0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0A22]/80 via-[#0D0A22]/65 to-[#0D0A22]/95" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(190,200,255,0.10)_0%,rgba(150,160,230,0.05)_60%,rgba(120,130,210,0.08)_100%)]" />
      </div>

      {/* Texture noise overlay for Awwwards-level expensive feel */}
      <div className="noise-overlay" />

      {/* Elegant Light Rays Background decoration */}
      <div className="absolute top-0 left-[10%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 right-[15%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />

      {/* 1. Capsule Floating Blurred Navigation */}
      <nav id="ministry-navigation" className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-8 py-4 sm:py-6 transition-all duration-700 flex justify-center">
        <div className={`w-full max-w-7xl rounded-full border transition-all duration-700 flex items-center justify-between px-4 sm:px-10 ${
          scrolled 
            ? 'bg-[#0D0A22]/75 border-white/12 py-2.5 sm:py-3 shadow-[0_25px_50px_-12px_rgba(13,10,34,0.85)] backdrop-blur-2xl' 
            : 'bg-transparent border-transparent py-3 sm:py-4'
        }`}>
          {/* SOTS Logo */}
          <button
            onClick={() => handleScrollTo('hero-portal')}
            className="flex items-center gap-3.5 text-left group cursor-pointer"
            id="nav-logo-btn"
          >
            <div className="w-10 h-10 rounded-full bg-[#F2B8C0] text-black flex items-center justify-center font-heading font-medium text-xl shadow-2xl transition-all duration-500 group-hover:scale-105">
              W
            </div>
            <div>
              <h1 className="font-heading font-semibold text-lg tracking-tight leading-none text-white group-hover:text-[#F2B8C0] transition-colors duration-300">
                New Wine SOTS
              </h1>
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#F2B8C0] block mt-1">
                SPIRIT AGENCY
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 font-sans text-xs uppercase tracking-widest font-bold">
            <button onClick={() => handleScrollTo('hero-portal')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">Home</button>
            <button onClick={() => handleScrollTo('ministry-mission')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">The Mandate</button>
            <button onClick={() => handleScrollTo('events-hub')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">Calendar</button>
            <button onClick={() => handleScrollTo('declarations-portal')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">Prophecies</button>
            <button onClick={() => handleScrollTo('sermons-vault')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">Vault</button>
            <button onClick={() => handleScrollTo('giving-portal')} className="text-[#F2B8C0] hover:text-white transition-colors cursor-pointer py-1">Giving</button>
            <button onClick={() => handleScrollTo('land-project')} className="text-[#F2B8C0] hover:text-white transition-colors cursor-pointer py-1">Land Project</button>
            <button onClick={() => handleScrollTo('contact-registry')} className="text-white/60 hover:text-[#F2B8C0] transition-colors cursor-pointer py-1">Contact</button>
          </div>

          {/* Nav Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACTS.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-transparent px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold flex items-center gap-2 transition-all duration-500 hover:scale-105"
              id="nav-telegram-action"
            >
              Telegram
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white cursor-pointer hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#0D0A22]/95 z-40 p-8 flex flex-col justify-between lg:hidden border-b border-white/5 animate-fade-in" id="mobile-navigation-drawer">
          <div className="space-y-8 pt-24 text-left">
            <button onClick={() => handleScrollTo('hero-portal')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">Home</button>
            <button onClick={() => handleScrollTo('ministry-mission')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">The Mandate</button>
            <button onClick={() => handleScrollTo('events-hub')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">Weekly Events</button>
            <button onClick={() => handleScrollTo('declarations-portal')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">Prophecy Board</button>
            <button onClick={() => handleScrollTo('sermons-vault')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">Teaching Vault</button>
            <button onClick={() => handleScrollTo('giving-portal')} className="block text-3xl font-heading font-medium text-[#F2B8C0] hover:text-white">Giving</button>
            <button onClick={() => handleScrollTo('land-project')} className="block text-3xl font-heading font-medium text-[#F2B8C0] hover:text-white">Land Project</button>
            <button onClick={() => handleScrollTo('contact-registry')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#F2B8C0]">Request Prayer</button>
          </div>
          
          <div className="space-y-4 text-left">
            <a
              href={CONTACTS.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#F2B8C0] text-black font-sans uppercase tracking-widest font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
            >
              Telegram Channel
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-[10px] text-white/30 tracking-widest font-sans uppercase">JOS, PLATEAU STATE, NIGERIA</p>
          </div>
        </div>
      )}

      {/* 2. Hero Section */}
      <section
        id="hero-portal"
        className="relative min-h-screen flex flex-col justify-center items-center pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12 text-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#F2B8C0]/5 rounded-full filter blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-10 px-4">
          <div className="inline-flex items-center gap-2.5 bg-[#F2B8C0]/10 border border-[#F2B8C0]/25 rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.25em] text-[#F2B8C0] font-bold">
            <Flame className="w-3.5 h-3.5 fill-current animate-pulse text-[#F2B8C0]" />
            <span>Faith · Prophecy · Miracles</span>
          </div>

          <h2 className="font-heading font-medium text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white tracking-tight leading-[0.95] max-w-4xl mx-auto flex flex-col items-center justify-center">
            <LetterCascade text="New Wine School" />
            <LetterCascade text="of the Spirit" className="stroke-text transition-all duration-700 italic" />
          </h2>

          <div className="space-y-4 max-w-3xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl text-white/60 font-body font-light leading-relaxed max-w-2xl mx-auto">
              An elite kingdom apostolic and prophetic equipping platform engineered for global spiritual activation.
            </p>
            <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#F2B8C0]/80 font-bold">
              COORDINATED BY APOSTLE BABS ADEWUNMI · JOS, NIGERIA
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => handleScrollTo('events-hub')}
              className="w-full sm:w-auto bg-white hover:bg-[#F2B8C0] text-black font-sans uppercase tracking-widest font-bold text-xs px-10 py-4.5 rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-2xl"
            >
              Explore Calendar
            </button>
            <button
              onClick={() => handleScrollTo('gallery')}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-sans uppercase tracking-widest font-bold text-xs px-10 py-4.5 rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer flex items-center justify-center gap-2"
            >
              <ImageIcon className="w-4 h-4" />
              View Gallery
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-[9px] tracking-[0.25em] font-sans font-bold">
          <span>Contemplate</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#F2B8C0]" />
        </div>
      </section>

      {/* 3. The Mandate */}
      <section id="ministry-mission" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 bg-[#0D0A22]/40 backdrop-blur-sm border-y border-white/5 z-10 overflow-hidden">
        <div className="absolute -right-32 top-1/4 w-[400px] h-[400px] bg-[#F2B8C0]/5 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-24 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 space-y-8 text-left">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max">
                The Core Mandate
              </span>
              <h3 className="font-heading font-medium text-white text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
                Apostolic and Prophetic Equipping.
              </h3>
              <p className="text-base text-white/60 font-body font-light leading-relaxed max-w-xl">
                We are strategically stationed in Jos, Plateau State, Nigeria, operating as a spiritual incubator for profound prophetic activation, doctrinal depths, and supernatural training under Apostle Babs Adewunmi.
              </p>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="aspect-[12/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group bg-zinc-900">
                <img
                  src={SanctuaryImage}
                  alt="Minimalist Spiritual Sanctuary Exhibit"
                  width={1080}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A22] via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Gallery Section */}
      <Gallery />

      {/* 3. Main Split Section */}
      <section id="events-hub" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 text-left reveal">
            <div className="space-y-4">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max">
                The Calendar
              </span>
              <h2 className="font-heading font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
                Equipping Streams
              </h2>
            </div>
            <div className="flex items-center bg-zinc-950 border border-white/10 p-1.5 rounded-full shrink-0 w-full lg:w-auto">
              <button onClick={() => setActiveTab('all')} className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all ${activeTab === 'all' ? 'bg-white text-black' : 'text-white/60'}`}>All</button>
              <button onClick={() => setActiveTab('weekly')} className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all ${activeTab === 'weekly' ? 'bg-white text-black' : 'text-white/60'}`}>Weekly</button>
              <button onClick={() => setActiveTab('special')} className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all ${activeTab === 'special' ? 'bg-white text-black' : 'text-white/60'}`}>Summits</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal delay-100">
            {filteredEvents.map((evt) => <EventCard key={evt.id} event={evt} />)}
          </div>
        </div>
      </section>

      {/* 5. Prophetic Declarations */}
      <section id="declarations-portal" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 bg-[#0D0A22]/40 backdrop-blur-sm border-t border-white/5 z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal delay-100">
            {PROPHETIC_DECLARATIONS.map((dec) => <DeclarationCard key={dec.id} declaration={dec} />)}
          </div>
        </div>
      </section>

      {/* 6. Sermons Vault */}
      <section id="sermons-vault" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal delay-100">
            {SERMONS.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} onPlay={(s) => setSelectedSermon(s)} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Giving Portal */}
      <section id="giving-portal" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 bg-[#0D0A22]/40 backdrop-blur-sm border-y border-white/5 z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 relative reveal flex justify-center items-center">
              <InteractiveBible3D />
            </div>
            <div className="lg:col-span-7 space-y-8 text-left reveal delay-100">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max">
                The Giving Portal
              </span>
              <h2 className="font-heading font-medium text-white text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
                Contribute and Partner with our Legacy
              </h2>
            </div>
          </div>
          <div className="reveal delay-200">
            <BankDetails accounts={BANK_ACCOUNTS} />
          </div>
        </div>
      </section>

      {/* 7.5 Land Project Showcase */}
      <section id="land-project" className="relative z-10 border-t border-white/5">
        <LandProjectShowcase onGive={() => handleScrollTo('giving-portal')} />
      </section>

      {/* 8. Contact & Location Registry */}
      <section id="contact-registry" className="relative py-16 sm:py-32 px-4 sm:px-6 md:px-12 z-10 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto reveal space-y-24">
          <LocationMap />
          <ContactForm />
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-[#0D0A22]/60 backdrop-blur-md text-white/40 py-12 sm:py-20 px-4 sm:px-6 md:px-12 border-t border-white/5 relative z-10 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0A22] via-[#0D0A22]/30 to-[#0D0A22]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start text-left">
          
          {/* Identity (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F2B8C0] flex items-center justify-center font-heading text-black font-semibold text-lg">
                W
              </div>
              <h4 className="font-heading font-medium text-xl text-white">New Wine SOTS</h4>
            </div>
            <p className="text-xs font-body font-light leading-relaxed text-white/40">
              New Wine School of the Spirit / Spirit Agency is a Kingdom apostolic equipping platform based in Jos, Plateau State, Nigeria under the coordinate leadership of Apostle Babs Adewunmi.
            </p>
            <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#F2B8C0] font-bold">
              Faith · Prophecy · Miracles
            </p>
          </div>

          {/* Spacer (1 column) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-white font-bold">Navigation Portal</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <button onClick={() => handleScrollTo('hero-portal')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Home</button>
              <button onClick={() => handleScrollTo('ministry-mission')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Mandate</button>
              <button onClick={() => handleScrollTo('events-hub')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Calendar</button>
              <button onClick={() => handleScrollTo('declarations-portal')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Prophecy</button>
              <button onClick={() => handleScrollTo('sermons-vault')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Teaching</button>
              <button onClick={() => handleScrollTo('giving-portal')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Giving</button>
              <button onClick={() => handleScrollTo('land-project')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Land Project</button>
              <button onClick={() => handleScrollTo('contact-registry')} className="hover:text-[#F2B8C0] transition-colors text-left cursor-pointer">Prayer</button>
            </div>
          </div>

          {/* Spacer (1 column) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Digital Portals (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-white font-bold">Official Portals</h4>
            <div className="flex flex-col gap-3 text-xs">
              <a href={CONTACTS.socials.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B8C0] flex items-center gap-2.5 transition-colors">
                <Compass className="w-4 h-4 text-[#F2B8C0]" />
                Telegram Channel
              </a>
              <a href={CONTACTS.socials.zoom} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B8C0] flex flex-col gap-0.5 transition-colors group">
                <span className="flex items-center gap-2.5">
                  <Video className="w-4 h-4 text-[#F2B8C0]" />
                  Zoom — Midnight Watch
                </span>
                <span className="ml-6 text-white/30 font-mono text-[10px]">ID: 449 399 7238 · Pass: WATCH</span>
              </a>
              <a href={CONTACTS.socials.waystream} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B8C0] flex items-center gap-2.5 transition-colors">
                <Globe className="w-4 h-4 text-[#F2B8C0]" />
                Waystream Live Audio
              </a>
              <a href={CONTACTS.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B8C0] flex items-center gap-2.5 transition-colors">
                <Youtube className="w-4 h-4 text-[#F2B8C0]" />
                YouTube Channel
              </a>
              <a href={CONTACTS.socials.blog} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B8C0] flex items-center gap-2.5 transition-colors">
                <Info className="w-4 h-4 text-[#F2B8C0]" />
                Legacy SOTS Blog
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-white/30">
          <p>© {new Date().getFullYear()} New Wine School of the Spirit. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-[10px] font-sans tracking-widest uppercase">PLATEAU STATE, NIGERIA</span>
          </div>
        </div>
      </footer>

      {/* Sermon Embedded Video Player Modal */}
      {selectedSermon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          <div
            onClick={() => setSelectedSermon(null)}
            className="absolute inset-0 bg-[#0D0A22]/95 backdrop-blur-md"
            id="modal-sermon-backdrop"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sermon-modal-title"
            className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.9)] z-10 space-y-4 sm:space-y-6"
          >
            <button
              ref={sermonCloseRef}
              onClick={() => setSelectedSermon(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-[#F2B8C0] text-black hover:bg-white flex items-center justify-center cursor-pointer font-bold shadow-lg transition-transform hover:scale-105"
              aria-label="Close player"
              id="modal-sermon-close"
            >
              ✕
            </button>

            <div className="text-left pr-12">
              <span className="text-[10px] font-sans tracking-widest text-[#F2B8C0] block uppercase mb-1">
                Apostolic Sermon Archive · {selectedSermon.date}
              </span>
              <h3 id="sermon-modal-title" className="font-heading font-medium text-white text-2xl sm:text-3xl tracking-tight">
                {selectedSermon.title}
              </h3>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0D0A22] border border-white/5">
              <iframe
                src={getEmbedUrl(selectedSermon.youtubeUrl)}
                title={selectedSermon.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            <div className="text-left text-xs sm:text-sm text-white/50 space-y-2">
              <p className="font-body font-light leading-relaxed">{selectedSermon.description}</p>
              <p className="text-[10px] font-sans tracking-widest uppercase text-white/30 pt-2 block">Preached by: {selectedSermon.preacher}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
