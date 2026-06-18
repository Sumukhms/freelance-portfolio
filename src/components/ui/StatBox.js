import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';

export const StatBox = ({ theme, value, label, change, changeType = 'positive', style, ...props }) => {
  const changeColor = changeType === 'positive' ? theme.colors.status.success : theme.colors.status.error;
  
  return (
    <Card theme={theme} variant="flat" style={{ border: theme.borders.light, overflow: 'hidden', ...style }} {...props}>
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ 
          fontSize: theme.typography.scale.sm.size, 
          color: theme.colors.text.secondary,
          textTransform: 'uppercase',
          letterSpacing: theme.typography.letterSpacing.caps,
          marginBottom: theme.spacing.sm,
        }}
      >
        {label}
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.3 }}
        style={{ 
          fontSize: theme.typography.scale['3xl'].size, 
          fontWeight: 700,
          fontFamily: theme.typography.fonts.display,
          color: theme.colors.accent.primary,
          marginBottom: change ? theme.spacing.xs : 0,
        }}
      >
        {value}
      </motion.div>
      {change && (
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ 
            fontSize: theme.typography.scale.xs.size, 
            color: changeColor,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span>{changeType === 'positive' ? '↑' : '↓'}</span>
          <span>{change}</span>
        </motion.div>
      )}
    </Card>
  );
};
