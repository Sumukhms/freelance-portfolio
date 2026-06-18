'use client';
import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, theme, variant = 'elevated', style, ...props }) => {
  const isElevated = variant === 'elevated';
  
  const baseStyle = {
    padding: theme.spacing.xl,
    borderRadius: theme.radius.lg,
    backgroundColor: isElevated ? `${theme.colors.bg.secondary}E6` : 'transparent', // E6 = 90% opacity for glass effect
    backdropFilter: isElevated ? 'blur(16px)' : 'none',
    WebkitBackdropFilter: isElevated ? 'blur(16px)' : 'none',
    boxShadow: isElevated ? `${theme.borders.light}, ${theme.shadows.md}` : 'none',
    color: theme.colors.text.primary,
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={baseStyle} 
      whileHover={isElevated ? { 
        y: -4, 
        boxShadow: `${theme.borders.medium}, ${theme.shadows.xl}` 
      } : {}}
      {...props}
    >
      {/* Subtle top glare for 3D realism */}
      {isElevated && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)`
        }} />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </motion.div>
  );
};
