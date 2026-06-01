import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, Check } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { usePremiumAudio } from '@/hooks/usePremiumAudio';

gsap.registerPlugin(ScrollTrigger);

const serviceOptions = [
  'Toyota Innova Crysta (7-Seater MPV)',
  'Toyota Taisor (5-Seater SUV Crossover)',
  'Toyota Etios (5-Seater Executive Sedan)',
  'Maruti Suzuki Swift (5-Seater Hatchback)',
  'Other / Special Custom Route',
];

type FormState = 'idle' | 'submitting' | 'success';

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const { playHoverSfx, playClickSfx } = usePremiumAudio();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.contact-left',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );

    gsap.fromTo('.contact-form-container',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );

    const fields = sectionRef.current.querySelectorAll('.form-field');
    gsap.fromTo(fields,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: fields[0], start: 'top 90%' },
      }
    );
  }, { scope: sectionRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSfx();
    setFormState('submitting');
    // Simulate submission
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  const inputClasses =
    'w-full h-[52px] px-4 bg-white/[0.04] border border-white/10 text-white font-inter placeholder:text-white/25 focus:border-apex-accent focus:outline-none focus:shadow-[0_0_0_3px_rgba(245,158,11,0.1)] transition-all duration-300';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-[120px] md:py-[160px]"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column - Info */}
          <div className="contact-left lg:w-[40%]" style={{ opacity: 0 }}>
            <span className="text-label text-apex-accent block mb-4">RESERVE A RIDE</span>
            <h2
              className="font-anton uppercase text-white leading-[0.95] tracking-[-0.01em] mb-6"
              style={{ fontSize: 'clamp(36px, 7vw, 64px)' }}
            >
              BOOK YOUR VEHICLE
            </h2>
            <p className="text-body-large max-w-[400px] mb-12" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Ready for a smooth journey? Fill out the reservation details, or book instantly via WhatsApp to secure your car today.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-apex-accent flex-shrink-0" />
                <span className="text-white">+91 70757 54717</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-apex-accent flex-shrink-0" />
                <span className="text-white">contact@honeytravels.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-apex-accent flex-shrink-0" />
                <span className="text-white">Kadapa, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-apex-accent flex-shrink-0" />
                <span style={{ color: 'rgba(255,255,255,0.55)' }}>24/7 Booking Support</span>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="mt-10 border border-white/10 overflow-hidden rounded-sm grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-500 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3862.967285143364!2d78.8241513!3d14.4716499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb96924b17bd9ef%3A0xe54b9f29bfbe6a5!2sHoney%20Travels!5e0!3m2!1sen!2sin!4v1717088921820!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Honey Travels Location"
              />
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="contact-form-container lg:w-[60%]" style={{ opacity: 0 }}>
            <div className="bg-white/[0.02] border border-white/[0.08] p-8 md:p-12">
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-apex-accent/10 flex items-center justify-center mb-6">
                    <Check size={32} className="text-apex-accent" />
                  </div>
                  <h3 className="font-anton text-2xl uppercase text-white mb-3">Booking Requested!</h3>
                  <p className="text-base mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Thank you. We will contact you within 15 minutes to confirm your ride.
                  </p>
                  <div onMouseEnter={playHoverSfx}>
                    <MagneticButton
                      onClick={() => {
                        playClickSfx();
                        const text = `Hello Honey Travels, I have submitted a booking request for ${formData.service}. My Name: ${formData.name}.`;
                        window.open(`https://wa.me/917075754717?text=${encodeURIComponent(text)}`, '_blank');
                      }}
                      className="text-label bg-apex-accent text-white px-8 py-3.5 hover:bg-[#D97706] transition-all duration-300 w-full"
                    >
                      CONFIRM ON WHATSAPP
                    </MagneticButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="form-field" style={{ opacity: 0 }}>
                    <label className="text-label block mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      className={inputClasses}
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field" style={{ opacity: 0 }}>
                    <label className="text-label block mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      className={inputClasses}
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-field" style={{ opacity: 0 }}>
                    <label className="text-label block mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      PHONE NUMBER
                    </label>
                    <input
                      type="tel"
                      required
                      className={inputClasses}
                      placeholder="Your Contact Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-field" style={{ opacity: 0 }}>
                    <label className="text-label block mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      SELECT VEHICLE
                    </label>
                    <select
                      required
                      className={`${inputClasses} appearance-none cursor-pointer`}
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.4)' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 16px center',
                      }}
                    >
                      <option value="" disabled>Choose a vehicle</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-apex-surface text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field" style={{ opacity: 0 }}>
                    <label className="text-label block mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      TELL US ABOUT YOUR TRIP / DESTINATION
                    </label>
                    <textarea
                      required
                      className={`${inputClasses} h-auto min-h-[140px] py-4 resize-y`}
                      placeholder="Describe your pickup point, destination, dates, and any special requests..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <div className="form-field" onMouseEnter={playHoverSfx} style={{ opacity: 0 }}>
                    <MagneticButton
                      className="w-full h-14 text-label bg-apex-accent text-white hover:bg-[#D97706] hover:shadow-[0_4px_24px_rgba(245,158,11,0.3)] transition-all duration-300 disabled:opacity-50"
                      strength={0.15}
                    >
                      {formState === 'submitting' ? 'REQUESTING...' : 'SEND BOOKING REQUEST'}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
