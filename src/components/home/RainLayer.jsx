import React, { useMemo } from 'react';

export default function RainLayer() {
  const streaks = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 3) * 1.7) % 100}%`,
        height: `${55 + (i % 5) * 18}px`,
        duration: `${0.7 + (i % 4) * 0.16}s`,
        delay: `${(i % 7) * 0.28}s`,
        opacity: 0.25 + (i % 4) * 0.08,
      })),
    []
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {streaks.map((s) => (
        <div
          key={s.id}
          className="anim-rain-streak"
          style={{
            left: s.left,
            height: s.height,
            animationDuration: s.duration,
            animationDelay: s.delay,
            opacity: s.opacity,
            top: 0,
          }}
        />
      ))}
    </div>
  );
}
