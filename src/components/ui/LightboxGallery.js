'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LightboxGallery = ({ images, theme }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!images || images.length === 0) return null;

  return (
    <>
      {/* Thumbnail Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: theme.spacing.xl,
        width: '100%'
      }}>
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            layoutId={`gallery-image-${img}`}
            onClick={() => setSelectedImage(img)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%',
              height: '300px',
              borderRadius: theme.radius.lg,
              overflow: 'hidden',
              cursor: 'zoom-in',
              boxShadow: theme.shadows.md,
              position: 'relative'
            }}
          >
            <motion.img
              src={img}
              alt={`Gallery image ${idx + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            {/* Hover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '24px'
              }}
            >
              ⛶
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'zoom-out',
              padding: '2rem'
            }}
          >
            <motion.img
              layoutId={`gallery-image-${selectedImage}`}
              src={selectedImage}
              alt="Expanded gallery view"
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: theme.radius.md,
                boxShadow: theme.shadows.xl
              }}
            />
            <div style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              color: 'rgba(255,255,255,0.5)',
              fontSize: '1rem',
              fontFamily: theme.typography.fonts.code,
              pointerEvents: 'none'
            }}>
              CLICK ANYWHERE TO CLOSE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
