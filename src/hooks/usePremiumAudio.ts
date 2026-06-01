import { useEffect, useRef } from 'react';

export const usePremiumAudio = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Initialize AudioContext lazily
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // procedural FM synthesis engine matching Warhol Arts reference
  const playProceduralSfx = (preset: 'hover' | 'click') => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      // FM Synth parameters matching reference
      const params = preset === 'hover' 
        ? { freqStart: 2000, attack: 0.001, decay: 0.02, gain: 0.04, detune: 150 }
        : { freqStart: 2000, attack: 0.001, decay: 0.05, gain: 0.10, detune: 300 };

      const t = ctx.currentTime;
      const gainNode = ctx.createGain();

      // Carrier Oscillator (Sine)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(params.freqStart, t);

      // Modulator Oscillator (Square)
      const mod = ctx.createOscillator();
      mod.type = 'square';
      mod.frequency.setValueAtTime(params.freqStart * 2, t);
      mod.detune.setValueAtTime(params.detune, t);

      // Modulator Gain (Depth)
      const modGain = ctx.createGain();
      modGain.gain.setValueAtTime(100, t);
      modGain.gain.exponentialRampToValueAtTime(0.01, t + params.decay);

      // Connect modulator to carrier frequency
      mod.connect(modGain);
      modGain.connect(osc.frequency);

      // Connect carrier to output gain
      gainNode.gain.setValueAtTime(0, t);
      gainNode.gain.linearRampToValueAtTime(params.gain * 0.5, t + params.attack);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t + params.attack + params.decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Play FM voices
      mod.start(t);
      osc.start(t);

      mod.stop(t + params.attack + params.decay + 0.1);
      osc.stop(t + params.attack + params.decay + 0.1);
    } catch (e) {
      // AudioContext blocked
    }
  };

  // Play a premium mechanical hover FM synthesis tick
  const playHoverSfx = () => {
    playProceduralSfx('hover');
  };

  // Play a premium mechanical click FM synthesis laser pop & trigger vibration haptics
  const playClickSfx = () => {
    playProceduralSfx('click');

    // Trigger premium light tactile vibration haptic
    if ('vibrate' in navigator) {
      navigator.vibrate(12);
    }
  };

  // Start smooth ambient lo-fi music from reference site URL
  const startAmbientMusic = () => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      if (!audioRef.current) {
        // Reference MP3 track from warhol-arts.webflow.io
        const audio = new Audio("https://raw.githubusercontent.com/iroms01/warhol-audio/main/sound_bg.mp3");
        audio.crossOrigin = "anonymous";
        audio.loop = true;
        audioRef.current = audio;

        const source = ctx.createMediaElementSource(audio);
        const gainNode = ctx.createGain();

        source.connect(gainNode);
        gainNode.connect(ctx.destination);

        sourceNodeRef.current = source;
        gainNodeRef.current = gainNode;
      }

      const gain = gainNodeRef.current;
      if (gain && ctx) {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        // Luxury slow fade-in
        gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 3.0);
      }

      audioRef.current.play().catch(() => {
        // Autoplay policy restriction
      });
    } catch (e) {
      // AudioContext blocked
    }
  };

  // Stop ambient music with a smooth fade-out
  const stopAmbientMusic = () => {
    try {
      const ctx = audioCtxRef.current;
      const gain = gainNodeRef.current;

      if (gain && ctx) {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
        // Smooth fade-out
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
      }

      setTimeout(() => {
        if (audioRef.current && gainNodeRef.current && gainNodeRef.current.gain.value < 0.01) {
          audioRef.current.pause();
        }
      }, 1200);
    } catch (e) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return {
    playHoverSfx,
    playClickSfx,
    startAmbientMusic,
    stopAmbientMusic,
    initAudio,
  };
};
