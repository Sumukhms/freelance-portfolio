'use client';
import React from 'react';
import { motion } from 'framer-motion';

export const CodeSnippet = ({ snippet, theme }) => {
  if (!snippet) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      style={{
        borderRadius: theme.radius.lg,
        overflow: 'hidden',
        boxShadow: theme.shadows.lg,
        backgroundColor: '#1e1e1e', // Classic VS Code dark
        border: '1px solid #333',
        marginBottom: theme.spacing.xl
      }}
    >
      {/* Mac OS Window Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        backgroundColor: '#2d2d2d',
        borderBottom: '1px solid #111'
      }}>
        <div style={{ display: 'flex', gap: '6px', marginRight: '16px' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ff5f56' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27c93f' }} />
        </div>
        <div style={{ 
          color: '#999', 
          fontFamily: theme.typography.fonts.code, 
          fontSize: '0.85rem' 
        }}>
          {snippet.title}
        </div>
      </div>
      
      {/* Code Body */}
      <div style={{
        padding: '20px',
        overflowX: 'auto',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.9rem',
        lineHeight: 1.5,
        color: '#00e5ff', // Cyan text for cyberpunk syntax
      }}>
        <pre style={{ margin: 0 }}>
          <code>{snippet.code}</code>
        </pre>
      </div>
    </motion.div>
  );
};
