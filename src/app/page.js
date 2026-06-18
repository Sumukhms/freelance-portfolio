"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const SystemsCore = dynamic(() => import('@/components/SystemsCore'), {
  ssr: false,
});

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div style={{ width: '100vw', height: '100vh', backgroundColor: '#0a0a0a' }} />;
  }

  return <SystemsCore />;
}
