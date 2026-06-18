import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = ({ theme, title, subtitle, backgroundImage, style, livePreview, github, ...props }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const baseStyle = {
    padding: `${theme.spacing['4xl']} ${theme.spacing.xl}`,
    minHeight: '70vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.colors.bg.primary,
    color: theme.colors.text.primary,
    position: 'relative',
    overflow: 'hidden',
    ...style,
  };

  return (
    <div ref={ref} style={baseStyle} {...props}>
      {/* Parallax Background */}
      <motion.div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          y,
          backgroundImage: backgroundImage 
            ? `linear-gradient(to bottom, rgba(10,10,10,0.8), ${theme.colors.bg.primary}), url(${backgroundImage})` 
            : `radial-gradient(circle at 20% 0%, rgba(0, 229, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 100%, rgba(124, 58, 237, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(255, 0, 110, 0.05) 0%, transparent 50%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />

      {/* Decorative Grid Overlay */}
      {!backgroundImage && (
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.5,
          zIndex: 1,
        }} />
      )}
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.2 }}
        style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 10, opacity }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ 
            margin: '0 0 24px 0', 
            fontSize: theme.typography.scale['4xl'].size,
            fontFamily: theme.typography.fonts.display,
          fontWeight: 800,
          letterSpacing: theme.typography.letterSpacing.headlines,
          maxWidth: '800px',
          lineHeight: theme.typography.lineHeight.headers,
        }}>
          <span style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #a0a0a0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textFillColor: 'transparent',
          }}>
            {title}
          </span>
        </motion.h1>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              margin: '0 0 2rem 0', 
              fontSize: theme.typography.scale.xl.size,
            color: theme.colors.text.secondary,
            maxWidth: '600px',
            lineHeight: theme.typography.lineHeight.body,
          }}>
            {subtitle}
          </motion.p>
        )}

        {(livePreview || github) && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ display: 'flex', gap: '16px', marginTop: '1rem', flexWrap: 'wrap' }}
          >
            {livePreview && (
              <a 
                href={livePreview} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
                style={{ 
                  background: theme.colors.accent.primary, 
                  color: '#000', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  textDecoration: 'none', 
                  fontWeight: 700,
                  fontFamily: theme.typography.fonts.body,
                }}
              >
                Live Demo ↗
              </a>
            )}
            {github && (
              <a 
                href={github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
                style={{ 
                  background: 'rgba(255,255,255,0.1)', 
                  color: '#fff', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  textDecoration: 'none', 
                  fontWeight: 600,
                  fontFamily: theme.typography.fonts.body,
                  border: theme.borders.light,
                  backdropFilter: 'blur(10px)',
                }}
              >
                View Source Code
              </a>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
