"use client";

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const SCENES = [
  { id: 'cursor', duration: 1800, label: 'Boot Sequence' },
  { id: 'initializing', duration: 2200, label: 'Initializing' },
  { id: 'particles', duration: 3000, label: 'Systems Online' },
  { id: 'converging', duration: 2000, label: 'Converging' },
  { id: 'ideas', duration: 2500, label: 'Concept Phase' },
  { id: 'architecture', duration: 2500, label: 'Architecture' },
  { id: 'building', duration: 2800, label: 'Building' },
];

// --- TYPEWRITER WITH ENHANCED STYLING ---
function TypeWriter({ text, speed = 50, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setDisplayed(text.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <div style={{
      fontSize: 'clamp(20px, 5vw, 36px)',
      fontFamily: "'JetBrains Mono', monospace",
      color: '#00e5ff',
      letterSpacing: '2px',
      minHeight: '50px',
      fontWeight: 400,
      textShadow: '0 0 20px rgba(0, 229, 255, 0.4)',
    }}>
      {displayed}
      {!isComplete && (
        <motion.span 
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          style={{ marginLeft: '4px', display: 'inline-block' }}
        >
          _
        </motion.span>
      )}
    </div>
  );
}

// --- ENHANCED PARTICLE FIELD ---
function ParticleChaoticField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 500 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4,
      size: Math.random() * 2 + 0.5,
      life: Math.random() * 0.5 + 0.5,
      maxLife: Math.random() * 0.5 + 0.5,
    }));

    let frameId;
    const animate = () => {
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add CRT scanline effect
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.02)';
      for (let i = 0; i < canvas.height; i += 2) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.005;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        if (p.life < 0) p.life = p.maxLife;

        const alpha = Math.sin(p.life * Math.PI) * 0.8;
        ctx.fillStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections between nearby particles
        particles.forEach((other) => {
          const dx = other.x - p.x;
          const dy = other.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.3 * (1 - distance / 100) * alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });

      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}

// --- CONVERGING PARTICLES WITH ENHANCED VISUALS ---
function ParticleConverging() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const particles = Array.from({ length: 450 }, (_, i) => ({
      index: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      hue: (i / 450) * 360,
    }));

    let frameCount = 0;
    const maxFrames = 140;
    let frameId;

    const animate = () => {
      frameCount++;
      if (frameCount > maxFrames) return;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Scanlines
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.02)';
      for (let i = 0; i < canvas.height; i += 2) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      const progress = frameCount / maxFrames;
      const easeProgress = progress < 0.5 
        ? 2 * progress * progress 
        : -1 + (4 - 2 * progress) * progress;

      particles.forEach((p, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const distance = 150 + (1 - easeProgress) * 250;

        p.x = centerX + Math.cos(angle) * distance;
        p.y = centerY + Math.sin(angle) * distance;

        // Draw particle with gradient glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gradient.addColorStop(0, `hsla(${p.hue}, 100%, 50%, ${0.8 * easeProgress})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);

        ctx.fillStyle = gradient;
        ctx.globalAlpha = easeProgress;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#00e5ff';
        ctx.globalAlpha = 0.9 * easeProgress;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connection lines
        if (i % 3 === 0) {
          ctx.strokeStyle = '#7c3aed';
          ctx.globalAlpha = 0.2 * easeProgress;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(centerX, centerY);
          ctx.stroke();
        }
      });

      // Core pulse
      const corePulse = easeProgress * 20;
      ctx.fillStyle = '#00e5ff';
      ctx.globalAlpha = 0.95 * easeProgress;
      ctx.shadowColor = `rgba(0, 229, 255, ${0.8 * easeProgress})`;
      ctx.shadowBlur = 30;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 10 + corePulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.shadowColor = 'transparent';
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}

// --- ARCHITECTURE DIAGRAM WITH ENHANCED DESIGN ---
function ArchitectureDiagram() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const nodes = [
      { x: centerX, y: centerY, label: 'CORE', color: '#00e5ff', radius: 14, delay: 0 },
      { x: centerX - 220, y: centerY - 180, label: 'Projects', color: '#ff006e', radius: 9, delay: 30 },
      { x: centerX + 220, y: centerY - 180, label: 'Systems', color: '#7c3aed', radius: 9, delay: 30 },
      { x: centerX, y: centerY + 200, label: 'Growth', color: '#00e5ff', radius: 9, delay: 60 },
    ];

    let frameCount = 0;
    const maxFrames = 180;
    let frameId;

    const animate = () => {
      frameCount++;
      if (frameCount > maxFrames) return;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Scanlines
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.02)';
      for (let i = 0; i < canvas.height; i += 2) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      const progress = Math.min(1, frameCount / maxFrames);

      // Draw connections with glow
      nodes.slice(1).forEach((node) => {
        const nodeProgress = Math.max(0, progress - node.delay / maxFrames);
        if (nodeProgress > 0) {
          const gradient = ctx.createLinearGradient(centerX, centerY, node.x, node.y);
          gradient.addColorStop(0, `rgba(0, 229, 255, ${0.4 * nodeProgress})`);
          gradient.addColorStop(1, `rgba(${node.color === '#ff006e' ? '255, 0, 110' : '124, 58, 237'}, ${0.2 * nodeProgress})`);

          ctx.strokeStyle = gradient;
          ctx.globalAlpha = nodeProgress;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
        }
      });

      // Draw nodes with animation
      nodes.forEach((node, idx) => {
        const nodeProgress = Math.max(0, progress - node.delay / maxFrames);

        if (nodeProgress > 0) {
          // Outer glow
          const glowGradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 2.5);
          glowGradient.addColorStop(0, `${node.color}40`);
          glowGradient.addColorStop(1, `${node.color}00`);

          ctx.fillStyle = glowGradient;
          ctx.globalAlpha = nodeProgress * 0.6;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Core circle
          ctx.fillStyle = node.color;
          ctx.globalAlpha = nodeProgress;
          ctx.shadowColor = node.color;
          ctx.shadowBlur = 20;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fill();

          // Label animation
          if (nodeProgress > 0.6) {
            ctx.fillStyle = node.color;
            ctx.globalAlpha = (nodeProgress - 0.6) / 0.4;
            ctx.font = "bold 13px 'JetBrains Mono'";
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.x, node.y + 30);
          }
        }
      });

      ctx.globalAlpha = 1;
      ctx.shadowColor = 'transparent';
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}

// --- SCENE RENDERER ---
function renderScene(sceneId) {
  switch (sceneId) {
    case 'cursor':
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%',
            fontSize: '48px',
            fontFamily: "'JetBrains Mono', monospace",
            color: '#00e5ff',
            letterSpacing: '4px',
            textShadow: '0 0 30px rgba(0, 229, 255, 0.6)'
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            &gt;
          </motion.span>
        </motion.div>
      );
    case 'initializing':
      return (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%', 
            paddingBottom: '80px'
          }}
        >
          <TypeWriter text="Initializing systems..." speed={45} />
        </motion.div>
      );
    case 'particles':
      return <ParticleChaoticField />;
    case 'converging':
      return <ParticleConverging />;
    case 'ideas':
      return (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%', 
            paddingBottom: '100px'
          }}
        >
          <TypeWriter text="Ideas become systems." speed={55} />
        </motion.div>
      );
    case 'architecture':
      return <ArchitectureDiagram />;
    case 'building':
      return (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%', 
            paddingBottom: '80px'
          }}
        >
          <TypeWriter text="I build software that scales." speed={50} />
        </motion.div>
      );
    default:
      return null;
  }
}

// --- MAIN INTRO COMPONENT ---
export default function IntroSequence({ onComplete }) {
  const [currentScene, setCurrentScene] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentScene >= SCENES.length) {
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      setCurrentScene((prev) => prev + 1);
      setProgress(0);
    }, SCENES[currentScene].duration);

    return () => clearTimeout(timer);
  }, [currentScene, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: currentScene >= SCENES.length ? 0 : 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        pointerEvents: currentScene >= SCENES.length ? 'none' : 'auto'
      }}
    >
      <AnimatePresence mode="wait">
        {currentScene < SCENES.length && (
          <motion.div
            key={currentScene}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {renderScene(SCENES[currentScene].id)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      {currentScene < SCENES.length && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 10000
        }}>
          <div style={{
            height: '2px',
            width: '120px',
            background: 'rgba(0, 229, 255, 0.2)',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SCENES[currentScene].duration / 1000, ease: "linear" }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #00e5ff, #7c3aed)',
                transformOrigin: 'left',
                borderRadius: '2px'
              }}
            />
          </div>
          <span style={{
            fontSize: '11px',
            color: '#00e5ff',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '1px',
            textTransform: 'uppercase',
            opacity: 0.7
          }}>
            {currentScene + 1} / {SCENES.length}
          </span>
        </div>
      )}
    </motion.div>
  );
}