'use client'; 

import React from 'react';
import { Container, Typography, Box, Divider } from '@mui/material';
import HowItWorksSection from '@/components/HowItWorksSection'; 
import TimelineIcon from '@mui/icons-material/Timeline';

/**
 * Page component for the dedicated "How It Works" route.
 */
export default function HowItWorksPage() {
  return (
    <Container maxWidth="xl" sx={{ py: 6 }}>
      
      {/* ... (omitted header) ... */}

      {/* --- Introduction/Detailed Context --- */}
      <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 6, maxWidth: 800, mx: 'auto' }}>
        {/* FIX 4: ' in SAFE-NET's becomes &apos; */}
        SAFE-NET&apos;s process is designed for speed and accuracy. Below is a detailed look at the three phases our AI model uses to classify content in milliseconds.
      </Typography>

      {/* ... (omitted rest of file, including the component="div" fix for hydration) ... */}

    </Container>
  );
}
