'use client';
import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const SKILLS = [
  { text: 'React', color: '#00d8ff' },
  { text: 'Node.js', color: '#8cc84b' },
  { text: 'Next.js', color: '#ffffff' },
  { text: 'Three.js', color: '#049ef4' },
  { text: 'MongoDB', color: '#47a248' },
  { text: 'Express', color: '#ffffff' },
  { text: 'TypeScript', color: '#3178c6' },
  { text: 'Tailwind', color: '#38bdf8' },
  { text: 'WebGL', color: '#990000' },
  { text: 'AI', color: '#ff006e' },
];

function SkillBlock({ position, text, color }) {
  const rigidBodyRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Add a gentle anti-gravity bobbing effect when they are resting on the floor
  useFrame((state) => {
    if (rigidBodyRef.current) {
      const pos = rigidBodyRef.current.translation();
      const time = state.clock.getElapsedTime();
      
      // If the block is resting near the floor, give it a tiny upward nudge so they look alive
      if (pos.y < -3.5) {
        const bob = Math.sin(time * 3 + pos.x) * 0.1;
        if (bob > 0) {
          rigidBodyRef.current.applyImpulse({ x: 0, y: bob, z: 0 }, true);
        }
      }
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
    if (rigidBodyRef.current) {
      rigidBodyRef.current.applyTorqueImpulse({ 
        x: (Math.random() - 0.5) * 2, 
        y: (Math.random() - 0.5) * 2, 
        z: (Math.random() - 0.5) * 2 
      }, true);
    }
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handlePointerDown = (e) => {
    e.stopPropagation();
    if (rigidBodyRef.current) {
      rigidBodyRef.current.applyImpulse({
        x: (Math.random() - 0.5) * 15,
        y: 15,
        z: (Math.random() - 0.5) * 15
      }, true);
      
      rigidBodyRef.current.applyTorqueImpulse({
        x: (Math.random() - 0.5) * 5,
        y: (Math.random() - 0.5) * 5,
        z: (Math.random() - 0.5) * 5
      }, true);
    }
  };

  return (
    <RigidBody 
      ref={rigidBodyRef} 
      position={position} 
      colliders="cuboid" 
      restitution={0.6} 
      friction={0.2}
      enabledRotations={[false, true, false]}
    >
      <group 
        onPointerOver={handlePointerOver} 
        onPointerOut={handlePointerOut}
        onPointerDown={handlePointerDown}
      >
        {/* Solid Dark Box */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.5, 1, 1]} />
          <meshStandardMaterial 
            color={hovered ? '#ffffff' : '#111111'} 
            roughness={0.2} 
            metalness={0.8}
            transparent
            opacity={0.9}
            emissive={hovered ? color : '#000000'}
            emissiveIntensity={hovered ? 0.5 : 0}
          />
        </mesh>
        
        {/* Glowing Wireframe Outline */}
        <mesh>
          <boxGeometry args={[2.55, 1.05, 1.05]} />
          <meshStandardMaterial 
            color={color} 
            wireframe 
            transparent 
            opacity={0.4} 
          />
        </mesh>

        {/* Floating 3D Text on the Front */}
        <Center position={[0, 0, 0.51]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.4}
            height={0.05}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.01}
            bevelOffset={0}
            bevelSegments={3}
          >
            {text}
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
          </Text3D>
        </Center>

        {/* Floating 3D Text on the Back (so it's always readable if it spins) */}
        <Center position={[0, 0, -0.51]} rotation={[0, Math.PI, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.4}
            height={0.05}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.01}
            bevelOffset={0}
            bevelSegments={3}
          >
            {text}
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
          </Text3D>
        </Center>
      </group>
    </RigidBody>
  );
}

export function PhysicsSkills({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <Physics gravity={[0, -9.81, 0]}>
        
        {/* Floor Enclosure */}
        <RigidBody type="fixed" position={[0, -5, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[20, 1, 10]} />
            <meshStandardMaterial color="#050505" transparent opacity={0.5} roughness={0.1} metalness={0.9} />
          </mesh>
        </RigidBody>

        {/* Invisible Walls */}
        <RigidBody type="fixed" position={[0, 0, -5]}>
          <CuboidCollider args={[10, 10, 0.5]} />
        </RigidBody>
        <RigidBody type="fixed" position={[0, 0, 5]}>
          <CuboidCollider args={[10, 10, 0.5]} />
        </RigidBody>
        <RigidBody type="fixed" position={[-10, 0, 0]}>
          <CuboidCollider args={[0.5, 10, 5]} />
        </RigidBody>
        <RigidBody type="fixed" position={[10, 0, 0]}>
          <CuboidCollider args={[0.5, 10, 5]} />
        </RigidBody>

        {/* Skill Blocks spawning in dynamically */}
        {SKILLS.map((skill, index) => {
          // Loot drop cinematic spawn: spawn very high up with wide horizontal scatter!
          const x = (Math.random() - 0.5) * 10;
          const y = 15 + index * 2 + Math.random() * 5;
          const z = (Math.random() - 0.5) * 4;
          return (
            <SkillBlock 
              key={skill.text} 
              text={skill.text} 
              color={skill.color} 
              position={[x, y, z]} 
            />
          );
        })}
        
      </Physics>
    </group>
  );
}
