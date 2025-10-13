'use client'; 

import React from 'react';
import { Container, Box, Typography, Button } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';


/**
 * Page component for the dedicated "Safety Model" route.
 * Provides a deep, focused dive into the AI technology and scoring logic.
 */
export default function SafetyModelPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      
      {/* --- Page Header --- */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <ScienceIcon sx={{ mr: 2, fontSize: 48 }} color="primary" />
        <Typography variant="h3" component="h1" fontWeight={700}>
          The SAFE-NET AI Model Deep Dive
        </Typography>
      </Box>

      {/* --- Introduction --- */}
      <Typography variant="h6" color="text.secondary" sx={{ mb: 6 }}>
        Transparency is core to our trust model. Understand the technology, scoring mechanics, and ethical commitments that power our content filter.
      </Typography>



      {/* --- Next Steps/CTA --- */}
      <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Typography variant="h5" fontWeight={600} gutterBottom>
              Want to learn more about our API access?
          </Typography>
          <Button 
            variant="outlined" 
            color="primary" 
            href="/resources"
            sx={{ mt: 1 }}
          >
            Go to Resources & Docs
          </Button>
      </Box>

    </Container>
  );
}