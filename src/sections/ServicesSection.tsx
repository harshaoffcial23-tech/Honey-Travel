import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Gauge, Sparkles, Circle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield size={24} />,
  gauge: <Gauge size={24} />,
  sparkle: <Sparkles size={24} />,
  circle: <Circle size={24} />,
};

const gridServices = [
  { icon: 'shield', title: 'AIRPORT PICKUP & DROP', desc: 'On-time premium transfers to Bengaluru, Chennai, Tirupati, and nearby airports.' },
  { icon: 'gauge', title: 'OUTSTATION TRIPS', desc: 'Comfortable long-distance journeys across South India with experienced drivers.' },
  { icon: 'sparkle', title: 'WEDDING CAR RENTAL', desc: 'Beautifully decorated premium cars to make your special day elegant and memorable.' },
  { icon: 'circle', title: 'CORPORATE RENTALS', desc: 'Reliable, executive vehicle setups for corporate transport, meetings, and events.' },
];

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.services-header',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );

    gsap.fromTo('.services-featured',
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.services-featured', start: 'top 80%' },
      }
    );

    const cards = sectionRef.current.querySelectorAll('.service-grid-card');
    gsap.fromTo(cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 85%' },
      }
    );

    gsap.fromTo('.service-bottom-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.service-bottom-card', start: 'top 85%' },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-[120px]"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        {/* Header */}
        <div className="services-header mb-16" style={{ opacity: 0 }}>
          <span className="text-label text-apex-accent block mb-4">WHAT WE OFFER</span>
          <h2
            className="font-anton uppercase text-white leading-[0.95] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(36px, 7vw, 96px)' }}
          >
            OUR RENTAL SERVICES
          </h2>
        </div>

        {/* Top Grid: Large Left + 2x2 Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Large Featured Card - Local City Rentals */}
          <div
            className="services-featured relative overflow-hidden group cursor-pointer"
            style={{
              minHeight: '480px',
              opacity: 0,
            }}
          >
            <img
              src="/images/service-ceramic.jpg"
              alt="Local City Rentals"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, #050505 0%, rgba(5,5,5,0.5) 50%, transparent 100%)' }}
            />
            <span
              className="absolute top-6 right-6 font-anton text-[72px] leading-none"
              style={{ color: 'rgba(255,255,255,0.08)' }}
            >
              01
            </span>
            <div className="absolute bottom-0 left-0 p-8 md:p-10">
              <h3 className="font-anton text-[28px] uppercase text-white tracking-[0.02em] leading-tight">
                LOCAL CITY RENTALS
              </h3>
              <p className="text-base mt-3 max-w-[320px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Flexible hourly and daily rental packages within Kadapa. Ride in clean, premium vehicles for running errands, events, or local travel.
              </p>
              <span className="text-label text-apex-accent mt-5 inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                VIEW VEHICLES <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </div>
          </div>

          {/* 2x2 Grid */}
          <div className="grid grid-cols-2 gap-6">
            {gridServices.map((service, i) => (
              <div
                key={i}
                className="service-grid-card bg-apex-surface border border-white/[0.06] p-6 md:p-8 flex flex-col justify-between group hover:bg-apex-surface-highlight hover:border-white/[0.12] transition-all duration-300 cursor-pointer"
                style={{ opacity: 0, aspectRatio: '1' }}
              >
                <div className="w-12 h-12 flex items-center justify-center border border-white/10 text-apex-accent group-hover:border-white/20 transition-colors duration-300">
                  {iconMap[service.icon]}
                </div>
                <div>
                  <h4 className="font-anton text-[18px] md:text-[22px] uppercase text-white tracking-[0.02em] leading-tight">
                    {service.title}
                  </h4>
                  <p className="text-sm mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: 2 Wide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly Rentals */}
          <div
            className="service-bottom-card relative overflow-hidden group cursor-pointer"
            style={{ minHeight: '280px', opacity: 0 }}
          >
            <img
              src="/images/service-interior.jpg"
              alt="Monthly Rentals"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 50%, transparent 100%)' }}
            />
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="font-anton text-[24px] uppercase text-white tracking-[0.02em]">
                MONTHLY RENTALS
              </h3>
              <p className="text-sm mt-2 max-w-[350px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Cost-effective, highly flexible long-term rental plans custom-tailored for individuals, professionals, and businesses.
              </p>
            </div>
          </div>

          {/* Family Tours */}
          <div
            className="service-bottom-card relative overflow-hidden group cursor-pointer"
            style={{ minHeight: '280px', opacity: 0 }}
          >
            <img
              src="/images/service-custom.jpg"
              alt="Family Tours"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 50%, transparent 100%)' }}
            />
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="font-anton text-[24px] uppercase text-white tracking-[0.02em]">
                FAMILY TOURS & TRIPS
              </h3>
              <p className="text-sm mt-2 max-w-[350px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Spacious, luxury vehicles like the Innova Crysta perfect for comfortable family picnics, tours, and long holidays.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
