import React from 'react';
import { C, glassCard } from '../../styles/tokens';

/**
 * Minimal Suspense fallback skeleton displayed while lazy route chunks load.
 */
export default function RouteLoadingSkeleton() {
  return (
    <div style={{ minHeight: '100vh', background: C.bg, paddingTop: 'calc(80px + 3rem)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
        <div style={{ height: 14, width: 180, borderRadius: 6, background: 'rgb(255 255 255 / 0.06)', marginBottom: 16 }} />
        <div style={{ height: 48, width: '48%', borderRadius: 10, background: 'rgb(255 255 255 / 0.06)', marginBottom: 32 }} />
        <div style={{ ...glassCard, height: 320, marginBottom: '1.5rem' }} />
      </div>
    </div>
  );
}
