import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Youtube, Twitter, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!footerRef.current) return;

    gsap.fromTo(footerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 90%' },
      }
    );

    const cols = footerRef.current.querySelectorAll('.footer-col');
    gsap.fromTo(cols,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 85%' },
      }
    );
  }, { scope: footerRef });

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-white/[0.06] pt-20 pb-10"
      style={{ zIndex: 1, opacity: 0 }}
    >
      <div className="container-apex">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          {/* Column 1: Brand */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <div className="font-anton text-[20px] tracking-[0.15em] text-white mb-2">
              HONEY<span className="text-apex-accent">TRAVELS</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Premium car rental services in Kadapa. Reliable, comfortable, safe, and transparently priced.
            </p>
          </div>

          {/* Column 2: Services */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 className="text-label text-white mb-6">SERVICES</h4>
            <ul className="flex flex-col gap-3">
              {['Local City Rentals', 'Airport Pickup & Drop', 'Outstation Trips', 'Wedding Car Rental', 'Corporate Rentals'].map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-sm transition-colors duration-300 hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Fleet */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 className="text-label text-white mb-6">PREMIUM FLEET</h4>
            <ul className="flex flex-col gap-3">
              {['Toyota Innova Crysta', 'Toyota Taisor Crossover', 'Toyota Etios Sedan', 'Maruti Suzuki Swift'].map((link) => (
                <li key={link}>
                  <a
                    href="#projects"
                    className="text-sm transition-colors duration-300 hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 className="text-label text-white mb-6">CONNECT</h4>
            <div className="flex gap-4 mb-6">
              {[Instagram, Youtube, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="transition-colors duration-300 hover:text-apex-accent"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+917075754717"
                className="text-sm transition-colors duration-300 hover:text-white"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                +91 70757 54717
              </a>
              <a
                href="mailto:contact@honeytravels.com"
                className="text-sm transition-colors duration-300 hover:text-white"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                contact@honeytravels.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] pt-8 text-center">
          <p className="text-label" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Honey Travels. All rights reserved.
          </p>
          <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Crafted with passion in Kadapa, Andhra Pradesh, India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
