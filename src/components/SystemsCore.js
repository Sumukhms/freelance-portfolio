"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import { 
  ScrollControls, 
  Scroll, 
  useScroll, 
  Environment, 
  Float, 
  Stars,
  Sparkles,
  Html,
  Preload,
  useCursor,
  StatsGl
} from '@react-three/drei';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { useAudio } from '@/hooks/useAudio';
import { PhysicsSkills } from '@/components/PhysicsSkills';


const PROJECTS = [
  {
    id: 'quickcart',
    name: 'QuickCart',
    tagline: 'Multi-Service Delivery Platform',
    description: 'MERN-stack platform combining food delivery, grocery ordering, and real-time order tracking into a single ecosystem.',
    colorHex: '#00e5ff',
    colorRGB: '0, 229, 255',
    align: 'right'
  },
  {
    id: 'edugram',
    name: 'Edugram',
    tagline: 'Modern Learning Platform',
    description: 'Intuitive educational platform with structured content delivery, responsive design, and scalable modern component architecture.',
    colorHex: '#7c3aed',
    colorRGB: '124, 58, 237',
    align: 'left'
  },
  {
    id: 'echomood',
    name: 'Echomood',
    tagline: 'AI Mood Tracking',
    description: 'AI-powered application that tracks emotions and generates personalized insights using real-time sentiment analysis workflows.',
    colorHex: '#ff006e',
    colorRGB: '255, 0, 110',
    align: 'right'
  },
];

// --- MORPHING 3D CRYSTAL CORE ---
function MorphingCrystal({ innerCoreRef, coreRef }) {
  return (
    <group>
      {/* Inner Glowing Core with Morphing Geometry */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.5, 2]} />
        <meshStandardMaterial 
          color="#00e5ff" 
          wireframe={true} 
          transparent 
          opacity={0.7}
          emissive="#00e5ff"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Central Sphere */}
      <mesh>
        <sphereGeometry args={[0.4, 64, 64]} />
        <meshStandardMaterial 
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Outer Glass Shell with Enhanced Material */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial 
          color="#ffffff"
          metalness={0.92}
          roughness={0.08}
          transparent={true}
          opacity={0.65}
          envMapIntensity={2.2}
          wireframe={false}
          emissive="#00e5ff"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Floating UI Labels */}
      <Html position={[1.8, 1.2, 0]} center className="pointer-events-none">
        <div
          style={{ 
            background: 'rgba(0, 229, 255, 0.12)', 
            border: '1px solid rgba(0, 229, 255, 0.4)', 
            backdropFilter: 'blur(8px)', 
            padding: '6px 14px', 
            borderRadius: '20px', 
            color: '#00e5ff', 
            fontFamily: "'JetBrains Mono', monospace", 
            fontSize: '9px', 
            textTransform: 'uppercase', 
            letterSpacing: '2.5px',
            whiteSpace: 'nowrap',
            boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)',
            animation: 'fadeInUp 0.6s ease-out 0.3s both'
          }}
        >
          System Core
        </div>
      </Html>
    </group>
  );
}

// --- INTERACTIVE PROJECT NODE ---
function ProjectNode({ p, index }) {
  const router = useRouter();
  const { playHoverTick, playClickWhoosh } = useAudio();
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Changes cursor to pointer when hovering
  useCursor(hovered);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Oscillating vertical movement
      const wave = Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.3;
      groupRef.current.position.y = wave;
      
      // Base rotation
      groupRef.current.rotation.x -= delta * 0.12 * (index % 2 === 0 ? 1 : -1);
      groupRef.current.rotation.z += delta * 0.18;
    }
    
    // Animate orbital rings
    if (ring1Ref.current && ring2Ref.current) {
      const speed = hovered ? 3.5 : 1; // Spin much faster when hovered
      ring1Ref.current.rotation.x += delta * 0.5 * speed;
      ring1Ref.current.rotation.y += delta * 0.8 * speed;
      ring2Ref.current.rotation.x -= delta * 0.6 * speed;
      ring2Ref.current.rotation.z -= delta * 0.4 * speed;
    }
  });

  // Scale up slightly when hovered
  const scale = hovered ? 1.45 : 1.3;

  return (
    <Float 
      speed={1.4 + index * 0.15} 
      rotationIntensity={2.2} 
      floatIntensity={2.3} 
      position={[
        p.align === 'right' ? -3.2 : 3.2, 
        -(index + 1) * 5.2, 
        Math.sin(index * 1.2) * 2.5
      ]}
    >
      <group 
        ref={groupRef}
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          playHoverTick();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          playClickWhoosh();
          router.push(`/showcase/${p.id}`);
        }}
      >
        {/* Core Icosahedron (The "Brain") */}
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial 
            color={p.colorHex}
            metalness={0.9}
            roughness={0.1}
            transparent={true}
            opacity={hovered ? 0.95 : 0.85}
            envMapIntensity={hovered ? 2.5 : 1.8}
            emissive={p.colorHex}
            emissiveIntensity={hovered ? 0.6 : 0.2}
          />
        </mesh>

        {/* Inner Orbital Ring */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.4, 0.02, 16, 100]} />
          <meshStandardMaterial 
            color={p.colorHex}
            emissive={p.colorHex}
            emissiveIntensity={hovered ? 0.8 : 0.3}
            wireframe
          />
        </mesh>

        {/* Outer Orbital Ring */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.7, 0.015, 16, 100]} />
          <meshStandardMaterial 
            color="#ffffff"
            transparent
            opacity={0.5}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.5 : 0.1}
          />
        </mesh>

        {/* Interactive UI Label */}
        <Html position={[0, -2.2, 0]} center className="pointer-events-none">
          <div
            style={{ 
              color: p.colorHex, 
              fontFamily: "'JetBrains Mono', monospace", 
              fontSize: '9px', 
              textTransform: 'uppercase', 
              letterSpacing: '1.5px',
              whiteSpace: 'nowrap',
              textShadow: `0 0 10px ${p.colorHex}40`,
              animation: `fadeInUp 0.5s ease-out ${0.2 + index * 0.1}s both`,
              opacity: hovered ? 1 : 0.7,
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {p.name} {hovered ? '— CLICK TO EXPLORE' : 'NODE'}
          </div>
        </Html>
      </group>
    </Float>
  );
}

// --- ADVANCED SPLINE CAMERA RIG ---
function CameraRig({ introState }) {
  const scroll = useScroll();
  useFrame((state, delta) => {
    if (introState === 'flying') {
      const offset = scroll.offset;
      
      // Swoop in z and x based on scroll to simulate 3D depth flying (weaving through nodes)
      const targetZ = 8 - Math.sin(offset * Math.PI) * 3;
      const targetX = Math.sin(offset * Math.PI * 2) * 2;

      state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 2, delta);
      state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2, delta);
      
      // Look slightly dynamically
      const lookTarget = new THREE.Vector3(targetX * 0.2, -offset * 5, 0);
      state.camera.lookAt(lookTarget);
    }
  });
  return null;
}

// --- INTERACTIVE NEURAL PARTICLES ---
function InteractiveParticles() {
  const particlesRef = useRef();
  const linesRef = useRef();
  const { mouse, viewport } = useThree();
  const count = 75;

  const particles = React.useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10),
        velocity: new THREE.Vector3((Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.02),
        originalPos: new THREE.Vector3()
      });
      temp[i].originalPos.copy(temp[i].position);
    }
    return temp;
  }, []);

  const lineGeometry = React.useMemo(() => new THREE.BufferGeometry(), []);
  const lineMaterial = React.useMemo(() => new THREE.LineBasicMaterial({ 
    color: 0x00e5ff, 
    transparent: true, 
    opacity: 0.15 
  }), []);

  useFrame(() => {
    if (!particlesRef.current || !linesRef.current) return;

    const mouse3D = new THREE.Vector3(
      (mouse.x * viewport.width) / 2,
      (mouse.y * viewport.height) / 2,
      0
    );

    const positions = particlesRef.current.geometry.attributes.position.array;
    const linePositions = [];

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.position.add(p.velocity);

      // Boundary bounce
      if (p.position.x > 15 || p.position.x < -15) p.velocity.x *= -1;
      if (p.position.y > 15 || p.position.y < -15) p.velocity.y *= -1;
      if (p.position.z > 8 || p.position.z < -8) p.velocity.z *= -1;

      // Mouse repel interaction
      const distToMouse = p.position.distanceTo(mouse3D);
      if (distToMouse < 4) {
        const dir = p.position.clone().sub(mouse3D).normalize();
        p.position.add(dir.multiplyScalar(0.08));
      }

      positions[i * 3] = p.position.x;
      positions[i * 3 + 1] = p.position.y;
      positions[i * 3 + 2] = p.position.z;

      // Draw lines between close particles
      for (let j = i + 1; j < count; j++) {
        const p2 = particles[j];
        if (p.position.distanceTo(p2.position) < 3.0) {
          linePositions.push(
            p.position.x, p.position.y, p.position.z,
            p2.position.x, p2.position.y, p2.position.z
          );
        }
      }
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  });

  const pointsGeometry = React.useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  return (
    <group>
      <points ref={particlesRef} geometry={pointsGeometry}>
        <pointsMaterial size={0.06} color="#00e5ff" transparent opacity={0.8} sizeAttenuation={true} />
      </points>
      <lineSegments ref={linesRef} geometry={lineGeometry} material={lineMaterial} />
    </group>
  );
}

// --- ENHANCED 3D SCENE ---
function Scene() {
  const scroll = useScroll();
  const groupRef = useRef();
  const coreRef = useRef();
  const innerCoreRef = useRef();

  useFrame((state, delta) => {
    const offset = scroll.offset;

    // Main group rotation & vertical movement
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y, 
        offset * Math.PI * 2, 
        3.5, 
        delta
      );
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y, 
        offset * 15, 
        3.5, 
        delta
      );
      
      // Add subtle tilt during scroll
      groupRef.current.rotation.x = offset * 0.3;
    }

    // Enhanced core rotation with morphing
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.15;
      coreRef.current.rotation.y += delta * 0.25;
    }
    
    // Pulsing inner core with scale morphing
    if (innerCoreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      innerCoreRef.current.scale.setScalar(pulse);
      innerCoreRef.current.rotation.y -= delta * 0.6;
      innerCoreRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Crystal Core */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2} position={[0, 0, 0]}>
        <group scale={1.5}>
          <MorphingCrystal innerCoreRef={innerCoreRef} coreRef={coreRef} />
        </group>
      </Float>

      {/* Interactive Project Nodes */}
      {PROJECTS.map((p, i) => (
        <ProjectNode key={p.id} p={p} index={i} />
      ))}

      {/* Interactive Neural Particles */}
      <InteractiveParticles />
      
      {/* 3D Physics Sandbox for Skills */}
      <PhysicsSkills position={[0, -22, 0]} />
    </group>
  );
}

// --- PREMIUM HTML OVERLAY WITH CSS ANIMATIONS ---
function Overlay({ introState }) {
  return (
    <Scroll html style={{ width: '100%', height: '700vh' }}>
      {/* PAGE 1: CINEMATIC HERO */}
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '0 10vw',
        position: 'relative'
      }}>
        {introState !== 'booting' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.2 }}
          >
            {/* Main Headline */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 style={{ 
                fontSize: 'clamp(2.5rem, 8vw, 6rem)', 
                fontFamily: "var(--font-space), 'Space Grotesk', sans-serif", 
                fontWeight: 900, 
                margin: '0 0 -20px 0', 
                color: '#ffffff',
                lineHeight: 0.95,
                letterSpacing: '-2px'
              }}>
                SUMUKH M S
                <span 
                  className="terminal-cursor"
                  style={{ 
                    fontSize: 'clamp(2.5rem, 8vw, 6rem)',
                    color: '#00e5ff',
                    display: 'inline-block',
                    marginLeft: '12px',
                    fontWeight: 900,
                    background: 'none',
                    boxShadow: 'none',
                    width: 'auto',
                    height: 'auto',
                    animation: 'cursorBlinkAdvanced 1.5s infinite'
                  }}
                >
                  .
                </span>
              </h1>
            </motion.div>
            
            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              style={{ 
                fontSize: 'clamp(1rem, 2.2vw, 1.5rem)', 
                color: '#b0b0b0', 
                fontFamily: "var(--font-inter), 'Inter', sans-serif", 
                maxWidth: '700px',
                marginTop: '2rem',
                lineHeight: 1.6,
                fontWeight: 300,
                letterSpacing: '0.3px',
              }}
            >
              <strong style={{ color: '#fff', fontWeight: 600 }}>Full Stack Developer</strong> building scalable web applications, backend systems, and <span style={{ color: '#00e5ff' }}>interactive digital experiences</span>.
            </motion.p>
            
            {/* CTA Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}
            >
              {/* Scroll Indicator */}
              <div 
                className="float-smooth"
                style={{ 
                  width: '24px', 
                  height: '40px', 
                  border: '2px solid rgba(255,255,255,0.3)', 
                  borderRadius: '20px', 
                  position: 'relative', 
                  display: 'flex', 
                  justifyContent: 'center'
                }}
              >
                <div 
                  style={{ 
                    width: '4px', 
                    height: '8px', 
                    background: '#00e5ff', 
                    borderRadius: '4px', 
                    marginTop: '4px'
                  }}
                />
              </div>

              {/* Scroll Label */}
              <div style={{ 
                color: '#00e5ff', 
                fontFamily: "'JetBrains Mono', monospace", 
                fontSize: '0.85rem', 
                textTransform: 'uppercase', 
                letterSpacing: '2px',
                fontWeight: 500
              }}>
                Scroll to Explore
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* PAGES 2-4: PROJECT SHOWCASE */}
      {PROJECTS.map((p, pageIndex) => (
        <div 
          key={p.id} 
          style={{ 
            height: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            alignItems: p.align === 'right' ? 'flex-end' : 'flex-start', 
            padding: '0 10vw', 
            position: 'relative'
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: p.align === 'right' ? 100 : -100, rotateY: p.align === 'right' ? -10 : 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              background: `linear-gradient(135deg, rgba(10, 10, 15, 0.5) 0%, rgba(${p.colorRGB}, 0.05) 100%)`,
              backdropFilter: 'blur(20px)', 
              padding: '3.5rem', 
              borderRadius: '24px', 
              border: `1px solid rgba(${p.colorRGB}, 0.2)`, 
              maxWidth: '500px',
              boxShadow: `0 25px 50px rgba(${p.colorRGB}, 0.15), 0 0 40px rgba(${p.colorRGB}, 0.05)`,
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, rgba(10, 10, 15, 0.7) 0%, rgba(${p.colorRGB}, 0.1) 100%)`;
              e.currentTarget.style.boxShadow = `0 30px 60px rgba(${p.colorRGB}, 0.25), 0 0 50px rgba(${p.colorRGB}, 0.1)`;
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, rgba(10, 10, 15, 0.5) 0%, rgba(${p.colorRGB}, 0.05) 100%)`;
              e.currentTarget.style.boxShadow = `0 25px 50px rgba(${p.colorRGB}, 0.15), 0 0 40px rgba(${p.colorRGB}, 0.05)`;
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {/* Accent Line */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '4px',
              background: `linear-gradient(90deg, transparent, ${p.colorHex}, transparent)`,
              opacity: 0.6
            }} />

            {/* Project Title */}
            <h2 
              style={{ 
                fontSize: '2.8rem', 
                fontFamily: "var(--font-space), 'Space Grotesk', sans-serif", 
                margin: '16px 0 0.5rem 0', 
                color: p.colorHex,
                fontWeight: 800,
                letterSpacing: '-0.5px'
              }}
            >
              {p.name}
            </h2>

            {/* Tagline */}
            <p
              style={{
                fontSize: '0.95rem',
                color: p.colorHex,
                fontFamily: "'JetBrains Mono', monospace",
                margin: '0 0 1.5rem 0',
                opacity: 0.8,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              {p.tagline}
            </p>

            {/* Description */}
            <p 
              style={{ 
                color: '#d1d5db', 
                lineHeight: 1.8, 
                marginBottom: '2rem',
                fontFamily: "var(--font-inter), 'Inter', sans-serif",
                fontSize: '1rem',
                fontWeight: 400
              }}
            >
              {p.description}
            </p>

            {/* CTA Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.location.href = `/showcase/${p.id}`;
              }}
              className="btn-primary"
              style={{ 
                pointerEvents: 'auto',
                display: 'inline-block', 
                background: p.colorHex, 
                color: '#000', 
                padding: '1.2rem 2.5rem', 
                borderRadius: '12px', 
                textDecoration: 'none', 
                fontWeight: 700,
                fontFamily: "var(--font-inter), 'Inter', sans-serif",
                fontSize: '0.95rem',
                letterSpacing: '0.5px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Explore Architecture →
            </button>
          </motion.div>
        </div>
      ))}

      {/* PAGE 5: ABOUT & SKILLS */}
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '0 10vw',
        position: 'relative'
      }}>
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-150px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '800px' }}
        >
          <h2 style={{ color: '#00e5ff', fontSize: '2.5rem', fontFamily: "var(--font-space), sans-serif", marginBottom: '1.5rem' }}>ABOUT ME</h2>
          <p style={{ color: '#d1d5db', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', fontFamily: "var(--font-inter), sans-serif" }}>
            I am a Computer Science Engineering student (B.E., Dr. Ambedkar Institute of Technology, Grad 2026) and Full Stack Developer passionate about building complete software products. My interests span full-stack development, backend engineering, real-time systems, and AI-powered automation.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>Frontend</h3>
              <ul style={{ color: '#b0b0b0', listStyleType: 'none', padding: 0, lineHeight: 1.8 }}>
                <li>React.js & Tailwind CSS</li>
                <li>Three.js & React Three Fiber</li>
                <li>Responsive Design & GSAP</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>Backend</h3>
              <ul style={{ color: '#b0b0b0', listStyleType: 'none', padding: 0, lineHeight: 1.8 }}>
                <li>Node.js & Express.js</li>
                <li>MongoDB & Mongoose</li>
                <li>REST APIs & Socket.IO</li>
                <li>JWT Auth & RBAC</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* PAGE 6: CONTACT */}
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: '0 10vw',
        position: 'relative',
        textAlign: 'center'
      }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.68, -0.55, 0.265, 1.55] }}
        >
          <h2 style={{ color: '#ffffff', fontSize: '4rem', fontFamily: "var(--font-space), sans-serif", marginBottom: '1rem' }}>Let's Build</h2>
          <p style={{ color: '#00e5ff', fontSize: '1.2rem', fontFamily: "'JetBrains Mono', monospace", marginBottom: '3rem' }}>Software Engineering • Full Stack Roles • Freelance</p>
          
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', pointerEvents: 'auto' }}>
            <a href="https://github.com/Sumukhms" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: '#333', color: '#fff', padding: '1rem 2rem', borderRadius: '12px', textDecoration: 'none', fontWeight: 600 }}>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sumukh-m-s-04a1aa25b/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: '#0a66c2', color: '#fff', padding: '1rem 2rem', borderRadius: '12px', textDecoration: 'none', fontWeight: 600 }}>
              LinkedIn
            </a>
            <a href="mailto:sumukhms.25@gmail.com" className="btn-primary" style={{ background: '#00e5ff', color: '#000', padding: '1rem 2rem', borderRadius: '12px', textDecoration: 'none', fontWeight: 600 }}>
              Get In Touch
            </a>
          </div>
          <p style={{ color: '#666', marginTop: '4rem', fontSize: '0.9rem', fontFamily: "'JetBrains Mono', monospace" }}>Bangalore, Karnataka, India</p>
        </motion.div>
      </div>

      {/* PAGE 7: EMPTY SPACE FOR PHYSICS SANDBOX */}
      <div style={{ height: '100vh', pointerEvents: 'none' }} />
    </Scroll>
  );
}

// --- MAIN COMPONENT ---
export default function SystemsCore() {
  const [introState, setIntroState] = useState('booting'); 
  const [devMode, setDevMode] = useState(false);

  useEffect(() => {
    // Reset window scroll to fix ScrollControls calculation on back navigation
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      setDevMode(localStorage.getItem('devMode') === 'true');
    }

    // Listen for toggle events from Terminal
    const handleDevModeToggle = () => {
      setDevMode(localStorage.getItem('devMode') === 'true');
    };

    window.addEventListener('devModeToggle', handleDevModeToggle);

    const timer = setTimeout(() => {
      setIntroState('flying');
    }, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('devModeToggle', handleDevModeToggle);
    };
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: '#030303', overflow: 'hidden', zIndex: 0 }}>
      <Canvas 
        camera={{ position: [0, 0, 0.1], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#030303']} />
        <Environment preset="city" />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.25} color="#ffffff" />
        <directionalLight 
          position={[15, 12, 8]} 
          intensity={1.2} 
          color="#ffffff"
          castShadow
        />
        <directionalLight 
          position={[-15, -10, -8]} 
          intensity={0.6} 
          color="#7c3aed"
        />
        
        {/* Atmospheric Elements */}
        <Stars 
          radius={60} 
          depth={60} 
          count={3500} 
          factor={5} 
          saturation={0.2} 
          fade 
          speed={0.8}
        />
        <Sparkles 
          count={120} 
          scale={18} 
          size={2.5} 
          speed={0.5} 
          opacity={0.25} 
          color="#00e5ff"
        />

        {/* Scrollable Content */}
        <ScrollControls pages={7} damping={0.12} distance={1.2}>
          {/* Camera Flight-In Animation */}
          <CameraRig introState={introState} />
          
          <Scroll>
            <Scene />
          </Scroll>
          <Overlay introState={introState} />
        </ScrollControls>

        {/* Cinematic Post-Processing */}
        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.8} 
            mipmapBlur 
            intensity={0.6} 
            radius={0.4} 
          />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>

        {/* Live Performance Metrics via Terminal DevMode */}
        {devMode && <StatsGl />}
      </Canvas>
    </div>
  );
}