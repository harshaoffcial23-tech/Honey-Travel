import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  stagger?: number;
  scrollTrigger?: boolean;
  asWords?: boolean;
}

const TextReveal: React.FC<TextRevealProps> = ({
  text,
  className = '',
  tag: Tag = 'h2',
  stagger = 0.12,
  scrollTrigger = true,
  asWords = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const words = containerRef.current.querySelectorAll('.reveal-word-inner');
    const fromVars = { yPercent: 120 };
    const toVars: gsap.TweenVars = {
      yPercent: 0,
      duration: 1.0,
      ease: 'power3.out',
      stagger,
    };

    if (scrollTrigger) {
      toVars.scrollTrigger = {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      };
    } else {
      toVars.delay = 0.8;
    }

    gsap.fromTo(words, fromVars, toVars);
  }, { scope: containerRef });

  const splitIntoWords = (text: string) => {
    return text.split(' ').map((word, i) => (
      <span
        key={i}
        className="reveal-word inline-block overflow-hidden align-bottom"
        style={{ paddingBottom: '0.1em' }}
      >
        <span className="reveal-word-inner inline-block">{word}</span>
        {i < text.split(' ').length - 1 && <span>&nbsp;</span>}
      </span>
    ));
  };

  const splitIntoLines = (text: string) => {
    return text.split('\n').map((line, i) => (
      <span key={i}>
        <span
          className="reveal-word inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: '0.1em' }}
        >
          <span className="reveal-word-inner inline-block">{line}</span>
        </span>
        {i < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {asWords ? splitIntoWords(text) : splitIntoLines(text)}
      </Tag>
    </div>
  );
};

export default TextReveal;
