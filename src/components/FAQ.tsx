import React from 'react';
import { Box, Container, Typography, Link as MuiLink } from '@mui/material';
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
      sx={{ 
        bgcolor: 'background.paper', 
        color: 'text.primary', 
        py: 6, 
        mt: 'auto',
        borderTop: '1px solid #ddd' // Add a subtle border line
      }}
    >
      <Container maxWidth="lg">
        {/* REPLACED Grid container with a responsive Box/Flex container */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' }, // Stack on mobile, row on tablet/desktop
            flexWrap: 'wrap',
            gap: 4, // Replaces Grid spacing
            justifyContent: 'space-between',
          }}
        >
          
          {/* 1. Brand and Copyright */}
          {/* REPLACED Grid item with Box. Uses flexBasis for responsive sizing. */}
          <Box sx={{ flexBasis: { xs: '100%', sm: '30%' } }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              SAFE-NET
            </Typography>
            <Typography variant="body2" color="text.secondary">
              &copy; {new Date().getFullYear()} Safe-Net AI. All rights reserved.
            </Typography>
          </Box>

          {/* 2. Navigation Links */}
          {/* REPLACED Grid item with Box. Uses flexBasis for responsive sizing. */}
          <Box sx={{ flexBasis: { xs: '50%', sm: '30%' } }}> 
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
                  sx={{ '&:hover': { color: 'primary.main' } }}
                >
                  {item.name}
                </MuiLink>
              ))}
            </Box>
          </Box>

          {/* 3. Legal and Social */}
          {/* REPLACED Grid item with Box. Uses flexBasis for responsive sizing. */}
          <Box sx={{ flexBasis: { xs: '40%', sm: '30%' } }}>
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
              <MuiLink href="#" color="text.primary" sx={{ '&:hover': { color: 'primary.main' } }}>
                <TwitterIcon />
              </MuiLink>
              <MuiLink href="#" color="text.primary" sx={{ '&:hover': { color: 'primary.main' } }}>
                <LinkedInIcon />
              </MuiLink>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
