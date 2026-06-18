'use client';
import React from 'react';
import { motion } from 'framer-motion';

export const ArchitectureDiagram = ({ nodes, theme }) => {
  if (!nodes || nodes.length === 0) return null;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.md,
      alignItems: 'center',
      padding: theme.spacing['2xl'],
      backgroundColor: `${theme.colors.bg.secondary}80`,
      borderRadius: theme.radius.xl,
      boxShadow: theme.borders.light,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {nodes.map((node, i) => (
        <React.Fragment key={node.id}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.2 }}
            style={{
              padding: theme.spacing.lg,
              minWidth: '240px',
              textAlign: 'center',
              backgroundColor: theme.colors.bg.primary,
              border: `1px solid ${theme.colors.accent.primary}50`,
              boxShadow: theme.shadows.md,
              borderRadius: theme.radius.lg,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: theme.spacing.sm,
              zIndex: 2
            }}
          >
            <span style={{ fontSize: '2rem' }}>{node.icon}</span>
            <span style={{ 
              fontFamily: theme.typography.fonts.code, 
              color: theme.colors.text.primary,
              fontWeight: 600
            }}>
              {node.label}
            </span>
          </motion.div>
          
          {i < nodes.length - 1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: 40, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2 + 0.1, duration: 0.4 }}
              style={{
                width: '2px',
                background: `linear-gradient(to bottom, ${theme.colors.accent.primary}, transparent)`,
                zIndex: 1
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
