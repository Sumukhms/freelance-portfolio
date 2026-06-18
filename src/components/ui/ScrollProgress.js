'use client';
import { motion, useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #00e5ff, #7c3aed)',
        transformOrigin: '0%',
        scaleX: scrollYProgress,
        zIndex: 9999,
        boxShadow: '0 0 10px rgba(0, 229, 255, 0.5)'
      }}
    />
  );
}
