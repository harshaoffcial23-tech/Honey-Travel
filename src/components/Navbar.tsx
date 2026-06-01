import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { usePremiumAudio } from '@/hooks/usePremiumAudio';

interface NavbarProps {
  lenisRef: React.MutableRefObject<any>;
}

const navLinks = [
  { label: 'FLEET', href: '#projects' },
  { label: 'SERVICES', href: '#services' },
  { label: 'ABOUT', href: '#manifesto' },
  { label: 'REVIEWS', href: '#stats' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ lenisRef }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const { playHoverSfx, playClickSfx, startAmbientMusic, stopAmbientMusic } = usePremiumAudio();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo('.nav-logo', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: 'power3.out' });
    gsap.fromTo('.nav-link-item', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, delay: 0.5, ease: 'power3.out' });
    gsap.fromTo('.nav-cta', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.8, ease: 'power3.out' });
    gsap.fromTo('.nav-audio', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.85, ease: 'power3.out' });
  }, []);

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -72 });
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [lenisRef]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 transition-all duration-300"
        style={{
          zIndex: 50,
          height: 72,
          backgroundColor: scrolled ? 'rgba(5,5,5,0.7)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="container-apex h-full flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              playClickSfx();
              scrollTo('#hero');
            }}
            onMouseEnter={playHoverSfx}
            className="nav-logo font-anton text-[18px] md:text-[20px] tracking-[0.15em] text-white select-none text-left"
          >
            HONEY<span className="text-apex-accent">TRAVELS</span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  playClickSfx();
                  scrollTo(link.href);
                }}
                onMouseEnter={playHoverSfx}
                className="nav-link-item text-label text-apex-text-secondary hover:text-white transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-apex-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                playClickSfx();
                window.open('https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20a%20rental.', '_blank');
              }}
              onMouseEnter={playHoverSfx}
              className="nav-cta hidden sm:block text-label text-white border border-white/20 px-6 py-2.5 hover:bg-apex-accent hover:border-apex-accent transition-all duration-300"
            >
              BOOK ON WHATSAPP
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => {
                playClickSfx();
                const nextState = !audioOn;
                setAudioOn(nextState);
                if (nextState) {
                  startAmbientMusic();
                } else {
                  stopAmbientMusic();
                }
              }}
              onMouseEnter={playHoverSfx}
              className="nav-audio hidden md:flex items-center justify-center w-10 h-10 border border-white/12 hover:border-white/30 transition-colors duration-300"
              title={audioOn ? "Mute ambient music" : "Play ambient music"}
            >
              {audioOn ? (
                <Volume2 size={16} className="text-white" />
              ) : (
                <VolumeX size={16} className="text-apex-text-muted" />
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => {
                playClickSfx();
                setMobileOpen(!mobileOpen);
              }}
              className="lg:hidden flex items-center justify-center w-10 h-10"
            >
              {mobileOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-apex-bg flex flex-col items-center justify-center gap-8" style={{ zIndex: 49 }}>
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => {
                playClickSfx();
                scrollTo(link.href);
              }}
              onMouseEnter={playHoverSfx}
              className="font-anton text-[clamp(32px,8vw,64px)] uppercase text-white hover:text-apex-accent transition-colors duration-300"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;
