import React from 'react';

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

const CinematicGrain: React.FC = React.memo(() => {
  return (
    <div
      className="fixed inset-0 pointer-events-none animate-grain"
      style={{
        zIndex: 9999,
        backgroundImage: noiseSvg,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
        opacity: 0.03,
        mixBlendMode: 'overlay',
      }}
    />
  );
});

CinematicGrain.displayName = 'CinematicGrain';

export default CinematicGrain;
