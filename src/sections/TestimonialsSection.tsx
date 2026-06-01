import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: 'Excellent service and neat, thoroughly sanitised vehicles. Highly recommended for any Kadapa travellers looking for a safe and hassle-free ride.',
    name: 'Ramesh K.',
    car: 'Toyota Innova Crysta',
    initials: 'RK',
    color: '#F59E0B',
  },
  {
    quote: 'Very smooth booking process — literally booked on WhatsApp and the car arrived right on time at my location. Exceptional professional standards.',
    name: 'Anitha M.',
    car: 'Toyota Taisor',
    initials: 'AM',
    color: '#D97706',
  },
  {
    quote: 'Extremely polite, professional drivers who know South India routes perfectly, and very transparent, affordable pricing. Will definitely use again.',
    name: 'Vijay R.',
    car: 'Toyota Etios',
    initials: 'VR',
    color: '#7C2D12',
  },
  {
    quote: 'Honey Travels made our family trip incredibly comfortable. The car was spotless and ran flawlessly throughout. Perfect outstation partner.',
    name: 'Srinivas T.',
    car: 'Maruti Suzuki Swift',
    initials: 'ST',
    color: '#B45309',
  },
];

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.testimonials-header',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );

    const cards = sectionRef.current.querySelectorAll('.testimonial-card');
    gsap.fromTo(cards,
      { opacity: 0, x: 60 },
      {
        opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 85%' },
      }
    );
  }, { scope: sectionRef });

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 424;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-[120px] overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        {/* Header with arrows */}
        <div className="testimonials-header flex items-end justify-between mb-12" style={{ opacity: 0 }}>
          <div>
            <span className="text-label text-apex-accent block mb-4">TESTIMONIALS</span>
            <h2
              className="font-anton uppercase text-white leading-[0.95] tracking-[-0.01em]"
              style={{ fontSize: 'clamp(36px, 7vw, 96px)' }}
            >
              WHAT OUR CLIENTS SAY
            </h2>
          </div>
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 flex items-center justify-center border border-white/15 hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 flex items-center justify-center border border-white/15 hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Cards */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pl-6 md:pl-[calc((100vw-1280px)/2+48px)] pr-6 pb-6"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="testimonial-card flex-shrink-0 w-[350px] md:w-[400px] glass-card p-8 md:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.15] hover:bg-white/[0.05] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            style={{ opacity: 0, scrollSnapAlign: 'start' }}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, j) => (
                <span key={j} className="text-apex-accent text-lg">★</span>
              ))}
            </div>

            {/* Quote */}
            <p className="text-lg leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.85)' }}>
              "{t.quote}"
            </p>

            {/* Divider */}
            <div className="w-full h-[1px] bg-white/[0.08] my-8" />

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-inter text-sm font-semibold text-white"
                style={{ backgroundColor: t.color, border: '2px solid rgba(255,255,255,0.1)' }}
              >
                {t.initials}
              </div>
              <div>
                <p className="font-inter font-semibold text-white">{t.name}</p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{t.car}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
