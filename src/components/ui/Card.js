import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, theme, variant = 'elevated', style, ...props }) => {
  const baseStyle = {
    padding: theme.spacing.xl,
    borderRadius: theme.radius.lg,
    backgroundColor: variant === 'flat' ? 'transparent' : theme.colors.bg.secondary,
    border: variant === 'flat' ? 'none' : theme.borders.light,
    boxShadow: variant === 'elevated' ? theme.shadows.md : 'none',
    color: theme.colors.text.primary,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    ...style,
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={baseStyle} 
      {...props}
      onMouseEnter={(e) => {
        if (variant === 'elevated') {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.01)';
          e.currentTarget.style.boxShadow = theme.shadows.lg;
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'elevated') {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = theme.shadows.md;
        }
      }}
    >
      {children}
    </motion.div>
  );
};
