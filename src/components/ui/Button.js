'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, theme, variant = 'primary', size = 'md', onClick, style, ...props }) => {
  const padding = size === 'lg' ? '16px 24px' : '12px 16px';
  const borderRadius = size === 'lg' ? theme.radius.lg : theme.radius.md;
  const [isHovered, setIsHovered] = useState(false);
  
  const baseStyle = {
    padding,
    borderRadius,
    fontWeight: 600,
    fontFamily: theme.typography.fonts.body,
    fontSize: theme.typography.scale[size === 'lg' ? 'lg' : 'base'].size,
    cursor: 'pointer',
    border: variant === 'outline' ? `1px solid ${theme.colors.accent.primary}` : 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    backgroundColor: variant === 'primary' ? theme.colors.accent.primary : 'transparent',
    color: variant === 'primary' ? '#000' : theme.colors.accent.primary,
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  return (
    <motion.button 
      style={baseStyle} 
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      {...props}
    >
      {/* Ripple / Glow effect */}
      {variant === 'primary' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(120deg, transparent, rgba(255,255,255,0.3), transparent)',
            backgroundSize: '200% 100%',
          }}
          transition={{ duration: 0.3 }}
        />
      )}
      {variant === 'outline' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: `${theme.colors.accent.primary}15`,
          }}
          transition={{ duration: 0.3 }}
        />
      )}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </motion.button>
  );
};
