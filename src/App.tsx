import React, { useState, useEffect } from 'react';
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
  Users
} from 'lucide-react';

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
import { BankDetails } from './components/BankDetails';
import { ContactForm } from './components/ContactForm';
import { LandMap } from './components/LandMap';
import { CountUp } from './components/CountUp';
import { InteractiveBible3D } from './components/InteractiveBible3D';
import { Sermon } from './types';

// Premium high-res generated visual assets
const SanctuaryImage = "/src/assets/images/sanctuary_aerial_1782738809507.jpg";
const SpiritualEncounterImage = "/src/assets/images/spiritual_encounter_1782738842581.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'weekly' | 'special'>('all');
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('live/')) {
      const id = url.split('live/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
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
    <div className="min-h-screen bg-black text-white font-body relative overflow-x-hidden selection:bg-[#DFB15B]/20 selection:text-[#DFB15B]">
      {/* Texture noise overlay for Awwwards-level expensive feel */}
      <div className="noise-overlay" />

      {/* Elegant Light Rays Background decoration */}
      <div className="absolute top-0 left-[10%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 right-[15%] w-[1px] h-[300vh] bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none z-0" />

      {/* 1. Capsule Floating Blurred Navigation */}
      <nav id="ministry-navigation" className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-6 transition-all duration-700 flex justify-center">
        <div className={`w-full max-w-7xl rounded-full border transition-all duration-700 flex items-center justify-between px-6 sm:px-10 ${
          scrolled 
            ? 'bg-black/75 border-white/10 py-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl' 
            : 'bg-transparent border-transparent py-4'
        }`}>
          {/* SOTS Logo */}
          <button
            onClick={() => handleScrollTo('hero-portal')}
            className="flex items-center gap-3.5 text-left group cursor-pointer"
            id="nav-logo-btn"
          >
            <div className="w-10 h-10 rounded-full bg-[#DFB15B] text-black flex items-center justify-center font-heading font-medium text-xl shadow-2xl transition-all duration-500 group-hover:scale-105">
              W
            </div>
            <div>
              <h1 className="font-heading font-semibold text-lg tracking-tight leading-none text-white group-hover:text-[#DFB15B] transition-colors duration-300">
                New Wine SOTS
              </h1>
              <span className="text-[8px] font-sans tracking-[0.25em] text-[#DFB15B] block mt-1">
                SPIRIT AGENCY
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 font-sans text-xs uppercase tracking-widest font-bold">
            <button onClick={() => handleScrollTo('hero-portal')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">Home</button>
            <button onClick={() => handleScrollTo('ministry-mission')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">The Mandate</button>
            <button onClick={() => handleScrollTo('events-hub')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">Calendar</button>
            <button onClick={() => handleScrollTo('declarations-portal')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">Prophecies</button>
            <button onClick={() => handleScrollTo('sermons-vault')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">Vault</button>
            <button onClick={() => handleScrollTo('giving-portal')} className="text-[#DFB15B] hover:text-white transition-colors cursor-pointer py-1">Giving</button>
            <button onClick={() => handleScrollTo('contact-registry')} className="text-white/60 hover:text-[#DFB15B] transition-colors cursor-pointer py-1">Contact</button>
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
        <div className="fixed inset-0 bg-black/95 z-40 p-8 flex flex-col justify-between lg:hidden border-b border-white/5 animate-fade-in" id="mobile-navigation-drawer">
          <div className="space-y-8 pt-24 text-left">
            <button onClick={() => handleScrollTo('hero-portal')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">Home</button>
            <button onClick={() => handleScrollTo('ministry-mission')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">The Mandate</button>
            <button onClick={() => handleScrollTo('events-hub')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">Weekly Events</button>
            <button onClick={() => handleScrollTo('declarations-portal')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">Prophecy Board</button>
            <button onClick={() => handleScrollTo('sermons-vault')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">Teaching Vault</button>
            <button onClick={() => handleScrollTo('giving-portal')} className="block text-3xl font-heading font-medium text-[#DFB15B] hover:text-white">Giving</button>
            <button onClick={() => handleScrollTo('contact-registry')} className="block text-3xl font-heading font-medium text-white/90 hover:text-[#DFB15B]">Request Prayer</button>
          </div>
          
          <div className="space-y-4 text-left">
            <a
              href={CONTACTS.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#DFB15B] text-black font-sans uppercase tracking-widest font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
            >
              Telegram Channel
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-[10px] text-white/30 tracking-widest font-sans uppercase">JOS, PLATEAU STATE, NIGERIA</p>
          </div>
        </div>
      )}

      {/* 2. Hero Section (Autoplay looping background video with overlay) */}
      <section
        id="hero-portal"
        className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-24 px-6 md:px-12 text-center overflow-hidden"
      >
        {/* Background Looping Video Asset */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30 filter scale-105"
          >
            <source src="https://res.cloudinary.com/dishitjng/video/upload/v1782737355/4776201_Silhouette_Man_3840x2160_pcudai.mp4" type="video/mp4" />
          </video>
          {/* Highly artistic dark premium gradients overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#DFB15B]/5 rounded-full filter blur-[140px]" />
        </div>

        {/* Hero Content Spread */}
        <div className="relative z-10 max-w-5xl mx-auto space-y-10 px-4">
          {/* Prophetic Badge */}
          <div className="inline-flex items-center gap-2.5 bg-[#DFB15B]/10 border border-[#DFB15B]/25 rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.25em] text-[#DFB15B] font-bold">
            <Flame className="w-3.5 h-3.5 fill-current animate-pulse text-[#DFB15B]" />
            <span>Faith · Prophecy · Miracles</span>
          </div>

          {/* Majestic Hero Display Title */}
          <h2 className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-[0.95] max-w-4xl mx-auto">
            New Wine School <br className="hidden md:inline" />
            <span className="stroke-text transition-all duration-700 italic">of the Spirit</span>
          </h2>

          {/* Leader Info & Bio */}
          <div className="space-y-4 max-w-3xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl text-white/60 font-body font-light leading-relaxed max-w-2xl mx-auto">
              An elite kingdom apostolic and prophetic equipping platform engineered for global spiritual activation.
            </p>
            <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#DFB15B]/80 font-bold">
              COORDINATED BY APOSTLE BABS ADEWUNMI · JOS, NIGERIA
            </p>
          </div>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => handleScrollTo('events-hub')}
              className="w-full sm:w-auto bg-white hover:bg-[#DFB15B] text-black font-sans uppercase tracking-widest font-bold text-xs px-10 py-4.5 rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-2xl"
              id="hero-join-events"
            >
              Explore Calendar
            </button>
            <button
              onClick={() => handleScrollTo('giving-portal')}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-sans uppercase tracking-widest font-bold text-xs px-10 py-4.5 rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer"
              id="hero-support-land"
            >
              Rayfield Land Initiative
            </button>
          </div>

          {/* Quick Connect Portal Strip */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-[10px] font-sans uppercase tracking-widest font-bold text-white/50">
            <a
              href={CONTACTS.socials.zoom}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-zinc-950/40 border border-white/5 rounded-2xl hover:border-[#DFB15B]/30 hover:text-white transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
            >
              <Video className="w-4 h-4 text-[#DFB15B]" />
              Zoom
            </a>
            <a
              href={CONTACTS.socials.waystream}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-zinc-950/40 border border-white/5 rounded-2xl hover:border-[#DFB15B]/30 hover:text-white transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
            >
              <Compass className="w-4 h-4 text-[#DFB15B]" />
              Waystream
            </a>
            <a
              href={CONTACTS.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-zinc-950/40 border border-white/5 rounded-2xl hover:border-[#DFB15B]/30 hover:text-white transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
            >
              <MessageSquare className="w-4 h-4 text-[#DFB15B]" />
              Telegram
            </a>
            <a
              href={CONTACTS.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-zinc-950/40 border border-white/5 rounded-2xl hover:border-[#DFB15B]/30 hover:text-white transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
            >
              <Youtube className="w-4 h-4 text-[#DFB15B]" />
              YouTube
            </a>
          </div>
        </div>

        {/* Elegant Scroll Down Element */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-[9px] tracking-[0.25em] font-sans font-bold">
          <span>Contemplate</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#DFB15B]" />
        </div>
      </section>

      {/* 3. The Mandate / Asymmetrical Layout with Editorial Spread */}
      <section id="ministry-mission" className="relative py-32 px-6 md:px-12 bg-black border-y border-white/5 z-10 overflow-hidden">
        {/* Subtle decorative gold blur behind */}
        <div className="absolute -right-32 top-1/4 w-[400px] h-[400px] bg-[#DFB15B]/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-24 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Editorial copy on the left */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 block w-max">
                The Core Mandate
              </span>
              <h3 className="font-heading font-medium text-white text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
                Apostolic and Prophetic Equipping.
              </h3>
              <p className="text-base text-white/60 font-body font-light leading-relaxed max-w-xl">
                We are strategically stationed in Jos, Plateau State, Nigeria, operating as a spiritual incubator for profound prophetic activation, doctrinal depths, and supernatural training under Apostle Babs Adewunmi.
              </p>
              
              <div className="pt-6 grid grid-cols-2 gap-8 border-t border-white/5">
                <div>
                  <h5 className="text-xl font-heading text-white mb-1">Spirit Agency</h5>
                  <p className="text-xs text-white/40 font-body leading-relaxed">Incubating dynamic prophetic ministries.</p>
                </div>
                <div>
                  <h5 className="text-xl font-heading text-white mb-1">Wine Mandate</h5>
                  <p className="text-xs text-white/40 font-body leading-relaxed">Dispensing apostolic revelations.</p>
                </div>
              </div>
            </div>

            {/* Premium editorial artwork overlay on the right */}
            <div className="lg:col-span-6 relative">
              <div className="aspect-[12/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group bg-zinc-900">
                <img
                  src={SanctuaryImage}
                  alt="Minimalist Spiritual Sanctuary Exhibit"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                {/* Gold frame shimmer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Overlapping coordinates capsule */}
              <div className="absolute -bottom-6 -left-6 bg-zinc-950/80 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-2xl text-left hidden sm:block max-w-xs">
                <span className="text-[9px] font-sans tracking-widest text-[#DFB15B] block mb-1.5 uppercase">HQ COORDINATES</span>
                <p className="text-xs text-white/90 font-bold">Plateau Hotel Novel Suites</p>
                <p className="text-[10px] text-white/40 mt-1">Rayfield, Jos, Nigeria</p>
              </div>
            </div>
          </div>

          {/* Overlapping SOTS Legacy section with an asymmetrical grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
            {/* Left box: Plateau suites details */}
            <div className="liquid-glass rounded-3xl p-8 sm:p-12 text-left border border-white/5 space-y-6 bg-zinc-950/20 group luxury-glow-card transition-all duration-700">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-transform group-hover:rotate-12 duration-500">
                <Compass className="w-5 h-5 text-[#DFB15B]" />
              </div>
              <h4 className="text-2xl font-heading text-white">Physical Sanctuary Portal</h4>
              <p className="text-sm text-white/50 leading-relaxed font-body font-light">
                Our local physical SOTS courses and weekly equipping sessions are officially hosted at the prestigious **Plateau Hotel Novel Suites** in Rayfield, Jos. This serves as our geographic hub for spiritual transmission.
              </p>
            </div>

            {/* Right box: Land site project coordinates */}
            <div className="liquid-glass rounded-3xl p-8 sm:p-12 text-left border border-white/5 space-y-6 bg-zinc-950/20 group luxury-glow-card transition-all duration-700">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-transform group-hover:rotate-12 duration-500">
                <Award className="w-5 h-5 text-[#DFB15B]" />
              </div>
              <h4 className="text-2xl font-heading text-white">Rayfield Landed Legacy Project</h4>
              <p className="text-sm text-white/50 leading-relaxed font-body font-light">
                We have acquired **6 high-value plots of land situated directly opposite the new Government House Complex** in Rayfield, Jos. Secured for 15 million Naira under the subsidiary of ARTOFINSERVE LTD, this is the foundational ground for SOTS Permanent Sanctuary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Events Portal with Clean Tab Navigation and Spacing */}
      <section id="events-hub" className="relative py-32 px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 text-left reveal">
            <div className="space-y-4">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 block w-max">
                The Calendar
              </span>
              <h2 className="font-heading font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
                Equipping Streams
              </h2>
              <p className="text-sm sm:text-base text-white/50 max-w-lg font-body font-light leading-relaxed">
                Position your coordinates for our regular weekly classes, monthly intercessory prayer surges, and apostolic summits.
              </p>
            </div>

            {/* Premium Capsule Filter Tabs */}
            <div className="flex items-center bg-zinc-950 border border-white/10 p-1.5 rounded-full shrink-0 w-full lg:w-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all duration-500 ${
                  activeTab === 'all' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                All Streams
              </button>
              <button
                onClick={() => setActiveTab('weekly')}
                className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all duration-500 ${
                  activeTab === 'weekly' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setActiveTab('special')}
                className={`flex-1 lg:flex-none px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold cursor-pointer transition-all duration-500 ${
                  activeTab === 'special' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                Summits
              </button>
            </div>
          </div>

          {/* Events Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal delay-100">
            {filteredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. 2024 Prophetic Declarations (Exhibit-style) */}
      <section id="declarations-portal" className="relative py-32 px-6 md:px-12 bg-black border-t border-white/5 z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#DFB15B]/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4 reveal">
            <span className="mx-auto text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 block w-max">
              The Prophetic Voice
            </span>
            <h2 className="font-heading font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
              Prophetic Declarations
            </h2>
            <p className="text-sm sm:text-base text-white/50 font-body font-light max-w-lg mx-auto leading-relaxed">
              Stand in strategic contemplation before these divine blueprints and prophetic definitions issued over this house.
            </p>
          </div>

          {/* Declarations grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal delay-100">
            {PROPHETIC_DECLARATIONS.map((dec) => (
              <DeclarationCard key={dec.id} declaration={dec} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Sermons Vault (Magazine Style) */}
      <section id="sermons-vault" className="relative py-32 px-6 md:px-12 z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 text-left reveal">
            <div className="space-y-4">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 block w-max">
                The Teachings
              </span>
              <h2 className="font-heading font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
                Featured Apostolic Archive
              </h2>
              <p className="text-sm sm:text-base text-white/50 max-w-lg font-body font-light leading-relaxed">
                Stream or digest revelatory teachings and deep spiritual architectures delivered directly by Apostle Babs Adewunmi.
              </p>
            </div>
            
            <a
              href={CONTACTS.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#DFB15B] text-black border border-transparent px-8 py-4 rounded-full text-[10px] uppercase tracking-widest font-sans font-bold flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] cursor-pointer w-full lg:w-auto justify-center"
              id="youtube-redirect-btn"
            >
              <Youtube className="w-4 h-4" />
              Visit YouTube Channel
            </a>
          </div>

          {/* Sermons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal delay-100">
            {SERMONS.map((sermon) => (
              <SermonCard
                key={sermon.id}
                sermon={sermon}
                onPlay={(s) => setSelectedSermon(s)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Rayfield Land & Giving Portal (Bento-Grid style with custom generated image) */}
      <section id="giving-portal" className="relative py-32 px-6 md:px-12 bg-black border-y border-white/5 z-10 overflow-hidden">
        <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-[#DFB15B]/5 rounded-full filter blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Interactive 3D Holy Scripture Block on the left */}
            <div className="lg:col-span-5 relative reveal flex justify-center items-center">
              <InteractiveBible3D />
            </div>

            {/* Texts on the right */}
            <div className="lg:col-span-7 space-y-8 text-left reveal delay-100">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 block w-max">
                The Giving Portal
              </span>
              <h2 className="font-heading font-medium text-white text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
                Contribute and Partner with our Legacy
              </h2>
              <p className="text-base text-white/50 font-body font-light leading-relaxed">
                Align with the Wine Mandate towards global evangelical outreaches, apostolic publications, or SOTS Rayfield sanctuary construction project opposite the Government House. Contemplate the financial details below to partner with us in faith.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5 text-xs text-white/40">
                <div>
                  <Users className="w-5 h-5 text-[#DFB15B] mb-2" />
                  <p className="font-bold text-white mb-1">Global Community</p>
                  <p>Supporting SOTS students around the globe with digital library access.</p>
                </div>
                <div>
                  <ShieldCheck className="w-5 h-5 text-[#DFB15B] mb-2" />
                  <p className="font-bold text-white mb-1">Secure Alignment</p>
                  <p>All funds directly supervised and audited by Apostle Babs Adewunmi.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Kingdom Impact Metrics with CountUp */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/5 reveal delay-100 bg-zinc-950/20 rounded-3xl p-8">
            <div className="space-y-2 text-center md:text-left">
              <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-medium text-[#DFB15B] tracking-tight">
                <CountUp to={6} suffix=" Plots" />
              </p>
              <p className="text-[10px] tracking-widest uppercase text-white/40 font-sans font-bold">Landed Coordinates</p>
              <p className="text-[11px] text-white/30 font-body font-light">Directly opposite Government House</p>
            </div>
            <div className="space-y-2 text-center md:text-left">
              <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-medium text-[#DFB15B] tracking-tight">
                <CountUp to={15} prefix="₦" suffix="M" />
              </p>
              <p className="text-[10px] tracking-widest uppercase text-white/40 font-sans font-bold">Acquisition Secured</p>
              <p className="text-[11px] text-white/30 font-body font-light">Funded through ARTOFINSERVE</p>
            </div>
            <div className="space-y-2 text-center md:text-left">
              <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-medium text-[#DFB15B] tracking-tight">
                <CountUp to={1500} suffix="+" />
              </p>
              <p className="text-[10px] tracking-widest uppercase text-white/40 font-sans font-bold">Auditorium Capacity</p>
              <p className="text-[11px] text-white/30 font-body font-light">Central primary equipping sanctuary</p>
            </div>
            <div className="space-y-2 text-center md:text-left">
              <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-medium text-[#DFB15B] tracking-tight">
                <CountUp to={100} suffix="%" />
              </p>
              <p className="text-[10px] tracking-widest uppercase text-white/40 font-sans font-bold">Apostolic Supervision</p>
              <p className="text-[11px] text-white/30 font-body font-light">Oversight by Apostle Babs Adewunmi</p>
            </div>
          </div>

          {/* Interactive Land Inventory Map */}
          <div className="reveal delay-150 pt-10 border-t border-white/5">
            <div className="text-center md:text-left mb-12">
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#DFB15B] uppercase bg-[#DFB15B]/5 px-3.5 py-1.5 rounded-full border border-[#DFB15B]/20 inline-block mb-4">
                Interactive Coordinates
              </span>
              <h3 className="font-heading font-medium text-white text-3xl sm:text-4xl tracking-tight leading-none mb-3">
                3D Rayfield Land Blueprint
              </h3>
              <p className="text-xs sm:text-sm text-white/40 max-w-xl font-body font-light">
                Hover or click on individual plots on our isometric physical survey map to visualize the future structures of the permanent SOTS Sanctuary site opposite the new Government House.
              </p>
            </div>
            <LandMap />
          </div>

          {/* Bank Details Board */}
          <div className="reveal delay-200">
            <BankDetails accounts={BANK_ACCOUNTS} />
          </div>
        </div>
      </section>

      {/* 8. Contact Registry / Intercession */}
      <section id="contact-registry" className="relative py-32 px-6 md:px-12 z-10 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto reveal">
          <ContactForm />
        </div>
      </section>

      {/* 9. Elite Timeless Minimal Footer */}
      <footer id="main-footer" className="bg-black text-white/40 py-20 px-6 md:px-12 border-t border-white/5 relative z-10 overflow-hidden">
        {/* Background Looping Video Asset */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-15 filter scale-105"
          >
            <source src="https://res.cloudinary.com/dishitjng/video/upload/v1782736449/2413852_Christ_Jesus_3840x2160_lblbvn.mp4" type="video/mp4" />
          </video>
          {/* Highly artistic dark premium gradients overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start text-left">
          
          {/* Identity (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#DFB15B] flex items-center justify-center font-heading text-black font-semibold text-lg">
                W
              </div>
              <h4 className="font-heading font-medium text-xl text-white">New Wine SOTS</h4>
            </div>
            <p className="text-xs font-body font-light leading-relaxed text-white/40">
              New Wine School of the Spirit / Spirit Agency is a Kingdom apostolic equipping platform based in Jos, Plateau State, Nigeria under the coordinate leadership of Apostle Babs Adewunmi.
            </p>
            <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#DFB15B] font-bold">
              Faith · Prophecy · Miracles
            </p>
          </div>

          {/* Spacer (1 column) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-white font-bold">Navigation Portal</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <button onClick={() => handleScrollTo('hero-portal')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Home</button>
              <button onClick={() => handleScrollTo('ministry-mission')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Mandate</button>
              <button onClick={() => handleScrollTo('events-hub')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Calendar</button>
              <button onClick={() => handleScrollTo('declarations-portal')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Prophecy</button>
              <button onClick={() => handleScrollTo('sermons-vault')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Teaching</button>
              <button onClick={() => handleScrollTo('giving-portal')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Giving</button>
              <button onClick={() => handleScrollTo('contact-registry')} className="hover:text-[#DFB15B] transition-colors text-left cursor-pointer">Prayer</button>
            </div>
          </div>

          {/* Spacer (1 column) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Digital Portals (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-white font-bold">Official Portals</h4>
            <div className="flex flex-col gap-3 text-xs">
              <a href={CONTACTS.socials.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-[#DFB15B] flex items-center gap-2.5 transition-colors">
                <Compass className="w-4 h-4 text-[#DFB15B]" />
                Telegram Channel
              </a>
              <a href={CONTACTS.socials.waystream} target="_blank" rel="noopener noreferrer" className="hover:text-[#DFB15B] flex items-center gap-2.5 transition-colors">
                <Globe className="w-4 h-4 text-[#DFB15B]" />
                Waystream Live Audio
              </a>
              <a href={CONTACTS.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#DFB15B] flex items-center gap-2.5 transition-colors">
                <Youtube className="w-4 h-4 text-[#DFB15B]" />
                YouTube Channel
              </a>
              <a href={CONTACTS.socials.blog} target="_blank" rel="noopener noreferrer" className="hover:text-[#DFB15B] flex items-center gap-2.5 transition-colors">
                <Info className="w-4 h-4 text-[#DFB15B]" />
                Legacy SOTS Blog
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-white/30">
          <p>© 2026 New Wine School of the Spirit. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-[10px] font-sans tracking-widest uppercase">PLATEAU STATE, NIGERIA</span>
          </div>
        </div>
      </footer>

      {/* Sermon Embedded Video Player Modal */}
      {selectedSermon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedSermon(null)}
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
            id="modal-sermon-backdrop"
          />

          <div className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.9)] z-10 space-y-6">
            <button
              onClick={() => setSelectedSermon(null)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-[#DFB15B] text-black hover:bg-white flex items-center justify-center cursor-pointer font-bold shadow-lg transition-transform hover:scale-105"
              aria-label="Close player"
              id="modal-sermon-close"
            >
              ✕
            </button>

            <div className="text-left">
              <span className="text-[10px] font-sans tracking-widest text-[#DFB15B] block uppercase mb-1">
                Apostolic Sermon Archive · {selectedSermon.date}
              </span>
              <h3 className="font-heading font-medium text-white text-2xl sm:text-3xl tracking-tight">
                {selectedSermon.title}
              </h3>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black border border-white/5">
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
