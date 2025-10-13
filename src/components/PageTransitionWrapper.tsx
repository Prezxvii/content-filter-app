// src/components/PageTransitionWrapper.tsx
'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

interface PageTransitionWrapperProps {
  children: React.ReactNode;
}

// Framer Motion variants for a subtle page fade-in
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

/**
 * A Client Component to wrap the page content with Framer Motion animations.
 */
const PageTransitionWrapper: React.FC<PageTransitionWrapperProps> = ({ children }) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={pageVariants}
      // Added style to ensure correct layout behavior
      style={{ width: '100%', minHeight: '100%', overflowX: 'hidden' }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransitionWrapper;