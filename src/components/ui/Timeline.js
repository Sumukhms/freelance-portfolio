import React from 'react';
import { motion } from 'framer-motion';

export const Timeline = ({ theme, items, vertical = true, style, ...props }) => {
  return (
    <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: theme.spacing.xl, ...style }} {...props}>
      {items.map((item, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', gap: theme.spacing.md, flex: 1 }}
        >
          {/* Connector & Node */}
          <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%', 
              backgroundColor: theme.colors.accent.primary,
              boxShadow: theme.shadows.glow,
              flexShrink: 0,
            }} />
            {i < items.length - 1 && (
              <div style={{
                [vertical ? 'width' : 'height']: '2px',
                [vertical ? 'height' : 'width']: '100%',
                backgroundColor: theme.colors.bg.tertiary,
                margin: vertical ? '8px 0' : '0 8px',
                flexGrow: 1,
              }} />
            )}
          </div>
          
          {/* Content */}
          <div style={{ paddingBottom: vertical ? theme.spacing.xl : 0 }}>
            <div style={{ 
              fontSize: theme.typography.scale.xs.size, 
              color: theme.colors.accent.secondary,
              fontFamily: theme.typography.fonts.code,
              marginBottom: theme.spacing.xs,
            }}>
              {item.date || `Step 0${i + 1}`}
            </div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: theme.typography.scale.lg.size, color: theme.colors.text.primary }}>
              {item.title}
            </h4>
            <p style={{ margin: 0, fontSize: theme.typography.scale.sm.size, color: theme.colors.text.secondary, lineHeight: 1.6 }}>
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
