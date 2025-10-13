import React from 'react';
import { Box, Container, Typography, Grid, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
// We'll use placeholder icons for now
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

// Reusing the Navbar links for easy access in the footer
const footerLinks = [
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Safety Model', href: '/safety-model' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Resources', href: '/resources' },
];

/**
 * Footer Component.
 * Implements a light-themed footer with off-white background and black text.
 */
const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      // UPDATED: Background is now off-white (background.paper)
      sx={{ 
        bgcolor: 'background.paper', 
        // UPDATED: Default text color is black (text.primary)
        color: 'text.primary', 
        py: 6, 
        mt: 'auto',
        borderTop: '1px solid #ddd' // Add a subtle border line
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          
          {/* 1. Brand and Copyright */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              SAFE-NET
            </Typography>
            {/* Copyright text is subtle gray */}
            <Typography variant="body2" color="text.secondary">
              &copy; {new Date().getFullYear()} Safe-Net AI. All rights reserved.
            </Typography>
          </Grid>

          {/* 2. Navigation Links */}
          <Grid item xs={6} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Explore
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {footerLinks.map((item) => (
                <MuiLink 
                  key={item.name} 
                  component={Link} 
                  href={item.href} 
                  color="text.secondary" // Links are subtle gray
                  underline="hover"
                  variant="body2"
                  // On hover, links use the primary (Cyan) color
                  sx={{ '&:hover': { color: 'primary.main' } }}
                >
                  {item.name}
                </MuiLink>
              ))}
            </Box>
          </Grid>

          {/* 3. Legal and Social */}
          <Grid item xs={6} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Legal & Connect
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <MuiLink component={Link} href="/privacy" color="text.secondary" underline="hover" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Privacy Policy
              </MuiLink>
              <MuiLink component={Link} href="/terms" color="text.secondary" underline="hover" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Terms of Service
              </MuiLink>
            </Box>
            
            {/* Social Icons */}
            <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
              {/* Icons use black as the default text color, changing to Cyan on hover */}
              <MuiLink href="#" color="text.primary" sx={{ '&:hover': { color: 'primary.main' } }}>
                <TwitterIcon />
              </MuiLink>
              <MuiLink href="#" color="text.primary" sx={{ '&:hover': { color: 'primary.main' } }}>
                <LinkedInIcon />
              </MuiLink>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;