'use client';

import { useEffect, useRef } from 'react';
import { landingMarkup } from '../lib/landingMarkup';
import { initialiseLandingInteractions } from '../lib/landingInteractions';

export default function LandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const cleanup = initialiseLandingInteractions();

    return cleanup;
  }, []);

  return (
    <div
      ref={rootRef}
      dangerouslySetInnerHTML={{ __html: landingMarkup }}
    />
  );
}