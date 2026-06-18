'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';

export const VideoPlayer = ({ url, theme }) => {
  if (!url) return null;

  return (
    <Card theme={theme} style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{
        position: 'relative',
        paddingTop: '56.25%', // 16:9 Aspect Ratio
        width: '100%',
        backgroundColor: '#000'
      }}>
        <video
          controls
          autoPlay
          muted
          loop
          playsInline
          src={url}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none'
          }}
        />
      </div>
    </Card>
  );
};
