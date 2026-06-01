import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePremiumAudio } from '@/hooks/usePremiumAudio';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'TOYOTA INNOVA CRYSTA',
    service: 'Spacious Luxury 7-Seater MPV',
    image: '/images/fleet_innova.png',
    status: 'Available Now',
    work: 'Ideal for family tours, corporate events, and premium outstation trips. Features powerful AC, deep legroom, and maximum comfort.',
    whatsapp: 'https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20am%20interested%20in%20booking%20Toyota%20Innova%20Crysta',
  },
  {
    name: 'TOYOTA TAISOR',
    service: 'Premium Sporty SUV Crossover',
    image: '/images/fleet_taisor.png',
    status: 'Available Now',
    work: '5-Seater Crossover SUV with bold styling, modern safety packages, excellent ground clearance, and superior city/highway ride quality.',
    whatsapp: 'https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20am%20interested%20in%20booking%20Toyota%20Taisor',
  },
  {
    name: 'TOYOTA ETIOS',
    service: 'Refined Executive Sedan',
    image: '/images/fleet_etios.png',
    status: 'Available Now',
    work: 'Comfortable 5-Seater Sedan known for outstanding reliability, absolute cleanliness, smooth highway cruise, and generous trunk storage.',
    whatsapp: 'https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20am%20interested%20in%20booking%20Toyota%20Etios',
  },
  {
    name: 'MARUTI SUZUKI SWIFT',
    service: 'Premium Dynamic Hatchback',
    image: '/images/fleet_swift.png',
    status: 'Available Now',
    work: 'Highly fuel-efficient and sporty 5-Seater Hatchback. Perfect choice for city navigation, daily commuting, and quick outstation travel.',
    whatsapp: 'https://wa.me/917075754717?text=Hello%20Honey%20Travels%2C%20I%20am%20interested%20in%20booking%20Maruti%20Suzuki%20Swift',
  },
];

const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { playHoverSfx, playClickSfx } = usePremiumAudio();

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.projects-header',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );

    const cards = sectionRef.current.querySelectorAll('.project-card');
    gsap.fromTo(cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 80%' },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-[120px]"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        {/* Header */}
        <div className="projects-header flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4" style={{ opacity: 0 }}>
          <div>
            <span className="text-label text-apex-accent block mb-4">FLEET</span>
            <h2
              className="font-anton uppercase text-white leading-[0.95] tracking-[-0.01em]"
              style={{ fontSize: 'clamp(36px, 7vw, 96px)' }}
            >
              PREMIUM RENTAL FLEET
            </h2>
          </div>
          <span
            onClick={() => window.open('https://wa.me/917075754717?text=Hello%20Honey%20Car%20Rentals%2C%20I%20would%20like%20to%20enquire%20about%20your%20rentals.', '_blank')}
            className="text-label text-white hover:text-apex-accent transition-colors duration-300 cursor-pointer flex items-center gap-2"
          >
            ENQUIRE ALL VEHICLES <span>&rarr;</span>
          </span>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              onClick={() => {
                playClickSfx();
                window.open(project.whatsapp, '_blank');
              }}
              onMouseEnter={playHoverSfx}
              className="project-card relative overflow-hidden group cursor-pointer"
              style={{ aspectRatio: '4/3', opacity: 0 }}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                loading="lazy"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.3) 50%, transparent 100%)',
                }}
              />

              {/* Hover Details */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                {/* Always visible */}
                <h3 className="font-anton text-[22px] md:text-[28px] uppercase text-white tracking-[0.02em] leading-tight">
                  {project.name}
                </h3>
                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {project.service}
                </p>

                {/* Hover reveal */}
                <div
                  className="overflow-hidden transition-all duration-500 ease-out"
                  style={{
                    maxHeight: 0,
                    opacity: 0,
                    transform: 'translateY(20px)',
                  }}
                >
                  <div
                    className="group-hover:max-h-[200px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out pt-4"
                    style={{
                      maxHeight: 0,
                      opacity: 0,
                      transform: 'translateY(20px)',
                    }}
                  >
                    <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      Status: {project.status}
                    </p>
                    <p className="text-sm mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      {project.work}
                    </p>
                    <span className="text-label text-apex-accent inline-flex items-center gap-2">
                      BOOK NOW ON WHATSAPP <span>&rarr;</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* CSS hover reveal fix */}
              <style>{`
                .project-card:hover .hover-details {
                  max-height: 200px !important;
                  opacity: 1 !important;
                  transform: translateY(0) !important;
                }
              `}</style>
              <div
                className="hover-details absolute inset-x-0 bottom-0 px-6 md:px-8 overflow-hidden transition-all duration-500 ease-out"
                style={{
                  maxHeight: 0,
                  opacity: 0,
                  transform: 'translateY(20px)',
                  paddingBottom: '2rem',
                }}
              >
                <div className="pt-0">
                  <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    Status: {project.status}
                  </p>
                  <p className="text-sm mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {project.work}
                  </p>
                  <span className="text-label text-apex-accent inline-flex items-center gap-2">
                    BOOK NOW ON WHATSAPP <span>&rarr;</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
