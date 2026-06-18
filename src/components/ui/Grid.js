import React from 'react';
import { motion } from 'framer-motion';

export const Grid = ({ children, theme, columns = 2, gap = 'xl', style, ...props }) => {
  const baseStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${columns === 4 ? '200px' : columns === 3 ? '280px' : '350px'}), 1fr))`,
    gap: theme.spacing[gap] || gap,
    width: '100%',
    ...style,
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      style={baseStyle} 
      {...props}
    >
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return (
            <motion.div variants={itemVariants}>
              {child}
            </motion.div>
          );
        }
        return child;
      })}
    </motion.div>
  );
};
