'use client';

import { useState, useEffect } from 'react';
import SplashScreen from './SplashScreen';

export default function SplashWrapper({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  function handleComplete() {
    document.body.style.overflow = '';
    setVisible(false);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  return (
    <>
      {visible && <SplashScreen onComplete={handleComplete} />}
      {children}
    </>
  );
}
