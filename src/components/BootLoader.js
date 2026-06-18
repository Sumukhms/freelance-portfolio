'use client';

import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export function BootLoader() {
  const { active, progress } = useProgress();
  const [show, setShow] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    // If not on the home page, immediately hide the 3D loader
    // because there are no Three.js assets to load!
    if (pathname !== '/') {
      setShow(false);
      return;
    }

    // When progress hits 100%, wait a tiny bit then fade out
    if (progress === 100) {
      const timer = setTimeout(() => {
        setShow(false);
      }, 1000); 
      return () => clearTimeout(timer);
    }
  }, [progress, pathname]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="bootloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.05, 
            filter: 'blur(10px)',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999999,
            backgroundColor: '#030303',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#00e5ff',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {/* Animated Geometric SVG Loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            style={{ width: '120px', height: '120px', marginBottom: '3rem', position: 'relative' }}
          >
            {/* Outer Ring */}
            <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, overflow: 'visible', transform: 'rotate(-90deg)' }}>
              <circle 
                cx="50" cy="50" r="45" 
                fill="none" 
                stroke="rgba(0, 229, 255, 0.1)" 
                strokeWidth="1.5"
              />
              <motion.circle 
                cx="50" cy="50" r="45" 
                fill="none" 
                stroke="#00e5ff" 
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * progress) / 100}
                style={{ 
                  filter: 'drop-shadow(0 0 12px rgba(0, 229, 255, 0.8))'
                }}
              />
            </svg>
            
            {/* Inner Rotating Core */}
            <motion.div
              animate={{ rotate: -720 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              style={{
                position: 'absolute',
                inset: '30%',
                border: '1px solid rgba(0, 229, 255, 0.6)',
                transform: 'rotate(45deg)',
                boxShadow: 'inset 0 0 20px rgba(0, 229, 255, 0.2), 0 0 10px rgba(0, 229, 255, 0.2)'
              }}
            />
            
             <motion.div
              animate={{ rotate: 720 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              style={{
                position: 'absolute',
                inset: '40%',
                border: '1px solid rgba(255, 0, 110, 0.4)',
                borderRadius: '50%',
                boxShadow: '0 0 10px rgba(255, 0, 110, 0.2)'
              }}
            />
          </motion.div>

          <div style={{ fontSize: '1.4rem', letterSpacing: '6px', marginBottom: '1.5rem', fontWeight: 600, textShadow: '0 0 20px rgba(0,229,255,0.5)' }}>
            SUMUKH OS
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '250px', height: '2px', background: 'rgba(0,229,255,0.1)', position: 'relative', overflow: 'hidden' }}>
              <motion.div 
                style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  height: '100%', 
                  background: '#00e5ff',
                  boxShadow: '0 0 15px #00e5ff'
                }}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'tween', ease: 'circOut', duration: 0.3 }}
              />
            </div>
            <div style={{ width: '50px', textAlign: 'right', fontSize: '0.9rem', color: 'rgba(0,229,255,0.8)' }}>
              {Math.round(progress)}%
            </div>
          </div>
          
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ marginTop: '2.5rem', fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', letterSpacing: '2px' }}
          >
            Initiating 3D Neural Cores...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
