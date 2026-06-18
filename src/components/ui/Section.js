import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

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
          <Reveal yOffset={30}>
            <div style={{ marginBottom: theme.spacing['2xl'] }}>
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
            </div>
          </Reveal>
        )}
        <Reveal delay={0.1}>
          {children}
        </Reveal>
      </div>
    </section>
  );
};
