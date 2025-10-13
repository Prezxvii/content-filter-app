import React from 'react';
import { Box } from '@mui/material';

/**
 * BackgroundShapes Component.
 * Renders the subtle, organic background "swoosh" shapes
 * characteristic of the minimalist design inspiration.
 * Marked with 'use client' just in case, though it's purely structural.
 */
const BackgroundShapes: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden', // Prevents shapes from causing scrollbars
        zIndex: 0, // Ensure shapes are behind all content
        pointerEvents: 'none', // Prevents shapes from blocking clicks
      }}
    >
      {/* Example Shape 1: Top Left - A large, soft gray/white blob */}
      <Box
        sx={{
          position: 'absolute',
          top: '-150px', // Start far up
          left: '-200px', // Start far left
          width: '600px',
          height: '600px',
          borderRadius: '50%', // Make it circular/blob-like
          opacity: 0.1, // Very subtle, low opacity
          // Use a radial gradient for a softer, organic look
          background: 'radial-gradient(circle, #F5F5F5 0%, #FFFFFF 70%)',
          transform: 'rotate(-20deg)', // Tilt for a dynamic look
        }}
      />

      {/* Example Shape 2: Bottom Right - Another large, soft gray/white blob */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '-200px', 
          right: '-300px',
          width: '800px',
          height: '800px',
          borderRadius: '50% 30% 60% 70% / 60% 40% 70% 50%', // Irregular blob shape
          opacity: 0.08, 
          background: 'radial-gradient(circle, #F5F5F5 0%, #FFFFFF 70%)',
          transform: 'rotate(45deg)',
        }}
      />
    </Box>
  );
};

export default BackgroundShapes;