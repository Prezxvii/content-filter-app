import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';

// Define the structure for the relevant navigation links
const navItems = [
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Safety Model', href: '/safety-model' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Resources', href: '/resources' },
];

/**
 * Header Component.
 * FIX: Login and Sign Up buttons now use the established '/login' and '/signup' routes.
 */
const Header: React.FC = () => {
  return (
    <AppBar position="static"> 
      <Toolbar sx={{ justifyContent: 'space-between', py: 1, px: { xs: 2, md: 5 } }}>
        
        {/* 1. Logo/Name (Left Side) - Links to Home */}
        <Link href="/" passHref style={{ textDecoration: 'none', color: 'inherit' }}>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 0, fontWeight: 'bold', letterSpacing: 1 }}
          >
            SAFE-NET
          </Typography>
        </Link>

        {/* 2. Centered Navigation Links (Middle) */}
        <Box 
          sx={{ 
            display: { xs: 'none', md: 'flex' }, 
            gap: 2, 
            mx: 'auto', 
            border: '1px solid #000000', 
            borderRadius: '50px', 
            p: '4px 16px' 
          }}
        >
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} passHref style={{ textDecoration: 'none' }}>
              <Button 
                sx={{ 
                  color: 'black', 
                  textTransform: 'none', 
                  fontWeight: 600,
                  px: 2 
                }}
              >
                {item.name}
              </Button>
            </Link>
          ))}
        </Box>

        {/* 3. Login/Signup Buttons (Right Side) */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {/* LOGIN Button (Outlined - Cyan) */}
          <Button 
            variant="outlined" 
            component={Link} 
            href="/login" // CORRECTED Link
            color="primary" 
            sx={{ 
              textTransform: 'none', 
              px: 3, 
              fontWeight: 600,
              borderColor: 'primary.main', 
              '&:hover': {
                borderColor: 'primary.dark', 
              }
            }}
          >
            Login
          </Button>
          
          {/* SIGN UP Button (Contained, Solid Black) */}
          <Button 
            variant="contained" 
            component={Link} 
            href="/signup" // CORRECTED Link
            color="secondary"
            sx={{ textTransform: 'none', px: 3, fontWeight: 600 }}
          >
            Sign Up
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Header;