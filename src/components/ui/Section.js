import React from 'react';
import { motion } from 'framer-motion';

export const Section = ({ children, theme, title, subtitle, dark = false, style, ...props }) => {
  const baseStyle = {
    padding: `${theme.spacing['4xl']} ${theme.spacing.xl}`,
    backgroundColor: dark ? theme.colors.bg.secondary : theme.colors.bg.primary,
    color: theme.colors.text.primary,
    ...style,
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  };

  return (
    <section style={baseStyle} {...props}>
      <div style={containerStyle}>
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: theme.spacing['2xl'] }}
          >
            {title && (
              <h2 style={{ 
                margin: '0 0 16px 0', 
                fontSize: theme.typography.scale['3xl'].size,
                fontFamily: theme.typography.fonts.display,
                fontWeight: 700,
                letterSpacing: theme.typography.letterSpacing.headlines,
              }}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p style={{ 
                margin: 0, 
                fontSize: theme.typography.scale.lg.size,
                color: theme.colors.text.secondary,
                maxWidth: '600px',
              }}>
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};
