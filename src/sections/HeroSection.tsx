import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lenisRef: React.MutableRefObject<any>;
}

const HeroSection: React.FC<HeroSectionProps> = ({ lenisRef }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hero entrance animation
  useGSAP(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline();

    // Video fade in
    tl.fromTo(
      videoRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' },
      0.3
    );

    // Overlay fade in
    tl.fromTo(
      '.hero-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' },
      0.5
    );

    // Headline words reveal
    const words = sectionRef.current.querySelectorAll('.hero-word-inner');
    tl.fromTo(
      words,
      { yPercent: 120 },
      {
        yPercent: 0,
        duration: 1.0,
        ease: 'power3.out',
        stagger: 0.12,
      },
      0.8
    );

    // Subheadline
    tl.fromTo(
      '.hero-subheadline',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      1.4
    );

    // CTAs
    tl.fromTo(
      '.hero-cta',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
      1.6
    );

    // Scroll indicator
    tl.fromTo(
      '.hero-scroll',
      { opacity: 0 },
      { opacity: 1, duration: 0.4 },
      2.0
    );
  }, { scope: sectionRef });

  // Parallax on scroll
  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.to(videoRef.current, {
      scale: 1.08,
      filter: 'brightness(1.1)',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '50vh top',
        scrub: true,
      },
    });

    gsap.to('.hero-content', {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '50vh top',
        scrub: true,
      },
    });
  }, { scope: sectionRef });

  const scrollTo = (href: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -72 });
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headlineWords = ['PREMIUM.', 'COMFORT.', 'JOURNEY.'];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-screen min-h-[100dvh] overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0, zIndex: 0 }}
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero-garage.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div
        className="hero-overlay absolute inset-0"
        style={{
          zIndex: 1,
          opacity: 0,
          background: 'linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.5) 50%, rgba(5,5,5,0.85) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="hero-content relative flex flex-col items-center justify-center text-center min-h-[100dvh] px-6"
        style={{ zIndex: 2 }}
      >
        {/* Headline */}
        <h1 className="font-anton uppercase text-white leading-[0.9] tracking-[-0.02em]"
          style={{ fontSize: 'clamp(48px, 12vw, 180px)' }}
        >
          {headlineWords.map((word, i) => (
            <span
              key={i}
              className="hero-word block overflow-hidden"
              style={{ paddingBottom: '0.05em' }}
            >
              <span className="hero-word-inner block">{word}</span>
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          className="hero-subheadline text-body-large max-w-[600px] mt-8"
          style={{ color: 'rgba(255,255,255,0.7)', opacity: 0 }}
        >
          Premium travel and car rental services in Kadapa. Experience unparalleled comfort, safety, and transparent pricing. Book your ride instantly via WhatsApp.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <MagneticButton
            onClick={() => window.open('https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20would%20like%20to%20enquire%20about%20a%20rental.', '_blank')}
            className="hero-cta text-label bg-apex-accent text-white px-10 py-3.5 hover:bg-[#D97706] hover:shadow-[0_4px_24px_rgba(245,158,11,0.4)] transition-all duration-300"
          >
            BOOK ON WHATSAPP
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollTo('#projects')}
            className="hero-cta text-label text-white border border-white/30 px-10 py-3.5 hover:border-white hover:bg-white/5 transition-all duration-300"
          >
            EXPLORE FLEET
          </MagneticButton>
        </div>

        {/* Scroll Indicator */}
        <div
          className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: 0 }}
        >
          <div className="relative w-[1px] h-12 bg-white/30 overflow-hidden">
            <div
              className="absolute w-1.5 h-1.5 bg-white rounded-full left-1/2 -translate-x-1/2"
              style={{ animation: 'scroll-indicator 1.5s ease-in-out infinite' }}
            />
          </div>
          <span className="text-label" style={{ color: 'rgba(255,255,255,0.3)' }}>SCROLL</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
