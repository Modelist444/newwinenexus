import { motion } from 'framer-motion';
import { Facebook, Instagram, Youtube, Mail, MapPin, Phone, ArrowRight, Video, MessageSquare, Radio } from 'lucide-react';

const SocialLink = ({ icon: Icon, href }: { icon: any, href: string }) => {
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, color: '#f59e0b' }}
            className="p-3 bg-white/5 rounded-full border border-white/10 text-slate-400 hover:bg-white/10 transition-colors"
        >
            <Icon size={20} />
        </motion.a>
    );
};

const FooterLink = ({ text }: { text: string }) => (
    <motion.a
        href="#"
        whileHover={{ x: 5, color: '#f59e0b' }}
        className="block text-slate-400 text-sm font-medium hover:text-amber-500 transition-colors"
    >
        {text}
    </motion.a>
);

const ContactFooter = () => {
    return (
        <footer id="contact" className="relative pt-24 pb-12 overflow-hidden bg-slate-950/90">
            {/* Scrolling Background Ticker */}
            <div className="absolute top-0 left-0 w-full overflow-hidden opacity-5 pointer-events-none select-none">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="whitespace-nowrap flex"
                >
                    <span className="text-[10rem] font-black text-white px-8">NEW WINE SCHOOL OF THE SPIRIT</span>
                    <span className="text-[10rem] font-black text-white px-8">NEW WINE SCHOOL OF THE SPIRIT</span>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 mb-16 sm:mb-20">
                    {/* Brand & Info */}
                    <div className="sm:col-span-2 md:col-span-4 space-y-8">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-2">SPIRIT AGENCY | <span className="text-amber-500">SOTS</span></h2>
                            <p className="text-slate-500 text-sm font-medium tracking-wide">Faith • Prophecy • Miracles</p>
                            <p className="text-slate-600 text-xs mt-1">Coordinated by Babs Adewunmi</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3 text-slate-400">
                                <MapPin size={20} className="text-amber-500 mt-1 shrink-0" />
                                <p className="text-sm leading-relaxed">
                                    Newwine Nexus Centre,<br />
                                    Off Government House Roundabout –<br />
                                    Bukuru New Express Road,<br />
                                    Little Rayfield, Jos, Plateau, Nigeria.
                                </p>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <Phone size={20} className="text-amber-500 shrink-0" />
                                <p className="text-sm">Contact via website</p>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <Mail size={20} className="text-amber-500 shrink-0" />
                                <p className="text-sm">info@newwinesots.org</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <SocialLink icon={Facebook} href="#" />
                            <SocialLink icon={Instagram} href="#" />
                            <SocialLink icon={Youtube} href="https://www.youtube.com/channel/UCv6NRsMslWfI-1jhFy5NF-g/" />
                        </div>
                    </div>

                    {/* Quick Link Columns */}
                    <div className="md:col-span-2 space-y-6">
                        <h3 className="text-white font-bold uppercase tracking-widest text-xs">Explore</h3>
                        <div className="space-y-4">
                            <FooterLink text="About Us" />
                            <FooterLink text="Sermons" />
                            <FooterLink text="Prophecies" />
                            <FooterLink text="Testimonies" />
                            <FooterLink text="Events" />
                        </div>
                    </div>

                    {/* Official Channels */}
                    <div className="md:col-span-3 space-y-6">
                        <h3 className="text-white font-bold uppercase tracking-widest text-xs">Official Channels</h3>
                        <div className="grid grid-cols-1 gap-5">
                            <div className="group">
                                <a
                                    href="https://us02web.zoom.us/j/4493997238?pwd=N2p2eXl3ZUFGdUpXS2k1dXUwZHNJZz09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-slate-400 hover:text-amber-500 transition-colors"
                                >
                                    <Video size={20} className="text-amber-500" />
                                    <span className="font-bold text-sm">Zoom Meeting</span>
                                </a>
                                <div className="mt-2 ml-8 space-y-1">
                                    <p className="text-[10px] text-slate-500 font-mono">ID: 449 399 7238</p>
                                    <p className="text-[10px] text-slate-500 font-mono">PASS: WATCH</p>
                                </div>
                            </div>

                            <a
                                href="https://t.me/newwinesots"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-400 hover:text-amber-500 transition-colors"
                            >
                                <MessageSquare size={20} className="text-amber-500" />
                                <div>
                                    <p className="font-bold text-sm">Telegram Channel</p>
                                    <p className="text-[10px] text-slate-500">Prophetic updates & news</p>
                                </div>
                            </a>

                            <a
                                href="https://app.waystream.io/newwinesots"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-400 hover:text-amber-500 transition-colors"
                            >
                                <Radio size={20} className="text-amber-500" />
                                <div>
                                    <p className="font-bold text-sm">Waystream</p>
                                    <p className="text-[10px] text-slate-500">Live audio streaming</p>
                                </div>
                            </a>

                            <a
                                href="https://www.youtube.com/channel/UCv6NRsMslWfI-1jhFy5NF-g/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-400 hover:text-amber-500 transition-colors"
                            >
                                <Youtube size={20} className="text-amber-500" />
                                <div>
                                    <p className="font-bold text-sm">Official YouTube</p>
                                    <p className="text-[10px] text-slate-500">Video teachings & archives</p>
                                </div>
                            </a>

                            <a
                                href="https://newineapp.wordpress.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-400 hover:text-amber-500 transition-colors"
                            >
                                <div className="p-1 bg-slate-800 rounded-md">
                                    <span className="font-serif text-xs font-bold text-amber-500">W</span>
                                </div>
                                <div>
                                    <p className="font-bold text-sm">New Wine Blog</p>
                                    <p className="text-[10px] text-slate-500">Articles & resources</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Connect Section */}
                    <div className="md:col-span-3 space-y-6">
                        <h3 className="text-white font-bold uppercase tracking-widest text-xs">Connect</h3>
                        <div className="space-y-4">
                            <FooterLink text="Giving" />
                            <FooterLink text="Newsletter" />
                            <FooterLink text="Volunteer" />
                        </div>

                        <div className="pt-4 space-y-4">
                            <p className="text-slate-500 text-xs">Stay updated with prophetic movements.</p>
                            <form className="relative">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full bg-white/5 border border-white/10 rounded-full py-2 px-4 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-xs"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-1 top-1 bg-amber-500 text-slate-950 p-1 rounded-full hover:bg-amber-400 transition-colors"
                                >
                                    <ArrowRight size={12} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-xs font-medium">
                        © 2025 Spirit Agency | New Wine School of the Spirit. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="text-slate-600 text-xs font-medium hover:text-slate-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="text-slate-600 text-xs font-medium hover:text-slate-400 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ContactFooter;
