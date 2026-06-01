import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ManifestoSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Label fade in
    gsap.fromTo('.manifesto-label',
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.5,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );

    // Headline words reveal
    const words = sectionRef.current.querySelectorAll('.manifesto-word-inner');
    gsap.fromTo(words,
      { yPercent: 120 },
      {
        yPercent: 0, duration: 1.0, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );

    // Paragraphs
    const paragraphs = sectionRef.current.querySelectorAll('.manifesto-para');
    gsap.fromTo(paragraphs,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );

    // Signature
    gsap.fromTo('.manifesto-sig',
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.6,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
      }
    );
  }, { scope: sectionRef });

  const headlineLines = ['TRUSTED', 'TRAVEL', 'PARTNER'];

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative py-[120px] md:py-[160px]"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column - Headline */}
          <div className="lg:w-1/2">
            <span
              className="manifesto-label text-label text-apex-accent block mb-6"
              style={{ opacity: 0 }}
            >
              OUR PHILOSOPHY
            </span>
            <h2
              className="font-anton uppercase text-white leading-[0.95] tracking-[-0.01em]"
              style={{ fontSize: 'clamp(36px, 7vw, 96px)' }}
            >
              {headlineLines.map((line, i) => (
                <span
                  key={i}
                  className="manifesto-word block overflow-hidden"
                  style={{ paddingBottom: '0.05em' }}
                >
                  <span className="manifesto-word-inner block">{line}</span>
                </span>
              ))}
            </h2>
          </div>

          {/* Right Column - Body Text */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <p className="manifesto-para text-body-large mb-6" style={{ color: 'rgba(255,255,255,0.7)', opacity: 0 }}>
              At Honey Travels, we believe your journey deserves more than just a means of transport — it deserves absolute peace of mind. We specialize in providing reliable, sanitized, and meticulously serviced vehicles for Kadapa and its surrounding areas.
            </p>
            <p className="manifesto-para text-base leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.55)', opacity: 0 }}>
              Whether you are planning a local trip, outstation excursion across South India, airport drop-off, or special wedding arrival, our professional, courteous, and highly experienced drivers ensure you reach your destination safely and on-time.
            </p>
            <p className="manifesto-para text-base leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.55)', opacity: 0 }}>
              With transparent, affordable pricing, a flexible range of daily and outstation rental packages, and instant bookings handled directly on WhatsApp, we have redefined how Kadapa travels.
            </p>
            <span className="manifesto-sig text-label text-white" style={{ opacity: 0 }}>
              — THE HONEY TEAM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
