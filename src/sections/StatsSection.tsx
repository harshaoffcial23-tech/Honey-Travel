import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 5000, suffix: '+', label: 'HAPPY JOURNEYS' },
  { value: 12, suffix: '+', label: 'PREMIUM VEHICLES' },
  { value: 99.9, suffix: '%', label: 'ON-TIME ARRIVAL', isDecimal: true },
  { value: 24, suffix: '/7', label: 'ACTIVE SUPPORT' },
];

const AnimatedCounter: React.FC<{
  target: number;
  suffix: string;
  isDecimal?: boolean;
  started: boolean;
}> = ({ target, suffix, isDecimal, started }) => {
  const [display, setDisplay] = useState('0');
  const counterRef = useRef({ value: 0 });

  useEffect(() => {
    if (!started) return;

    const obj = counterRef.current;
    gsap.to(obj, {
      value: target,
      duration: 2.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (isDecimal) {
          setDisplay(obj.value.toFixed(1));
        } else {
          setDisplay(Math.floor(obj.value).toLocaleString());
        }
      },
    });
  }, [started, target, isDecimal]);

  return (
    <span>
      {display}{suffix}
    </span>
  );
};

const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useGSAP(() => {
    if (!sectionRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 85%',
      onEnter: () => setStarted(true),
    });

    // Dividers
    gsap.fromTo('.stat-divider',
      { scaleY: 0 },
      {
        scaleY: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative py-[100px] border-y border-white/[0.06]"
      style={{ zIndex: 1 }}
    >
      <div className="container-apex">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, i) => (
            <React.Fragment key={i}>
              <div className="text-center relative">
                <div
                  className="font-anton text-white leading-none tracking-[-0.02em]"
                  style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    isDecimal={stat.isDecimal}
                    started={started}
                  />
                </div>
                <p
                  className="text-label mt-3"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  {stat.label}
                </p>
              </div>

              {/* Divider (not on last item, hidden on mobile) */}
              {i < stats.length - 1 && (
                <div
                  className="stat-divider hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-16 bg-white/[0.06] origin-center"
                  style={{
                    left: `${((i + 1) / stats.length) * 100}%`,
                    transform: 'translateY(-50%) scaleY(0)',
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
