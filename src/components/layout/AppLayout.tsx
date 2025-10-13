'use client'; // <--- ADDED: This ensures the component runs entirely on the client after initial SSR.

import React from 'react';
import { Box } from '@mui/material';
import Header from './Header'; 
// TODO: We will import the Footer here once it's created
// import Footer from './Footer'; 

interface AppLayoutProps {
  children: React.ReactNode;
}

/**
 * AppLayout Component.
 * This is the central layout wrapper for the entire application.
 * It ensures a consistent structure (Header, main content, Footer) on all pages.
 * * It uses the MUI Box component to structure the main content area.
 */
const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    // Box acts as the primary container, ensuring the content is structured vertically.
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh', // Ensures the layout covers the full viewport height
      }}
    >
      {/* 1. Header is fixed at the top */}
      <Header />

      {/* 2. Main content area for the current page */}
      {/* flexGrow: 1 makes this section take up all available vertical space, 
          pushing the Footer (when added) to the bottom. */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      {/* 3. Footer (Placeholder for future implementation) */}
      {/* <Footer /> */} 
    </Box>
  );
};

export default AppLayout;