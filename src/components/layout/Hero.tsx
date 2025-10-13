import React from 'react';
import { Box, Typography, Container } from '@mui/material';
// Uses the path alias fixed previously
import SearchWidget from '@/components/SearchWidget'; 

/**
 * Hero Component.
 * Implements the centralized, high-impact typography with content updated
 * to "Filtering Content with AI".
 */
const Hero: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: '80vh', 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start', 
        alignItems: 'center',
        textAlign: 'center',
        pt: 10, 
        pb: 8, 
        backgroundColor: 'background.default', 
      }}
    >
      <Container maxWidth="lg">
        
        {/* Main Heading - Line 1: "Filtering Content" */}
        <Typography
          variant="h2"
          component="h1"
          sx={{ 
            fontWeight: 600, 
            fontSize: { xs: '3rem', sm: '5rem', md: '6rem' }, 
            color: 'text.primary',
            lineHeight: 1.1,
          }}
        >
          {/* Main word "Filtering" (Black) */}
          Filtering <Box component="span" sx={{ fontWeight: 600, color: 'primary.main' }}>Content</Box>
        </Typography>

        {/* Main Heading - Line 2: "with AI" */}
        <Typography
          variant="h2"
          component="h1"
          sx={{ 
            fontWeight: 600, 
            fontSize: { xs: '3rem', sm: '5rem', md: '6rem' }, 
            color: 'text.primary',
            mb: 6, 
            lineHeight: 1.1,
          }}
        >
          {/* Subtle word "with" (Gray) and main word "AI" (Black) */}
          <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>with</Box> AI
        </Typography>


        {/* Subtitle / Description */}
        <Container maxWidth="sm">
            <Typography
            variant="h6"
            color="text.secondary" 
            sx={{ mb: 8, fontWeight: 300 }}
            >
            The next generation of online safety. Instantly scan URLs, text, and keywords with our AI engine to block inappropriate content and create a safer digital experience.
            </Typography>
        </Container>


        {/* The Search Widget component */}
        <SearchWidget />
        
      </Container>
    </Box>
  );
};

export default Hero;