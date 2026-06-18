'use client';
import { motion } from 'framer-motion';

export const Reveal = ({ children, delay = 0, yOffset = 40, blur = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.16, 1, 0.3, 1] 
      }}
    >
      {children}
    </motion.div>
  );
};
