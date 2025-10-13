'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper,
  Link as MuiLink,
  Divider,
  InputAdornment, // Needed for the icon
  IconButton // Needed for the clickable icon
} from '@mui/material';
import Link from 'next/link';
import GoogleIcon from '@mui/icons-material/Google'; 
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';


/**
 * LoginCard Component.
 * FIX: Added state and logic for password visibility toggle (the "eye" icon).
 */
const LoginCard: React.FC = () => {
  // State to handle password visibility
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Login attempt...');
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '80vh', 
        py: 4 
      }}
    >
      <Paper
        elevation={0} 
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: { xs: '90%', sm: 400 },
          p: 5, 
          textAlign: 'center',
          backgroundColor: 'background.default', 
          borderRadius: '16px',
          
          // Cyan Border and Blur/Glow Effect
          border: '2px solid',
          borderColor: 'primary.main', 
          boxShadow: (theme) => `0 0 15px 3px ${theme.palette.primary.main}30, 0 4px 10px rgba(0,0,0,0.05)`, 
        }}
      >
        {/* Title */}
        <Typography variant="h4" component="h1" gutterBottom fontWeight={600} sx={{ mt: 1, mb: 1 }}>
          Login
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Welcome back to SAFE-NET.
        </Typography>

        {/* 1. Login with Google */}
        <Button
          variant="outlined"
          fullWidth
          size="large"
          startIcon={<GoogleIcon />}
          color="secondary" 
          sx={{ mb: 2, textTransform: 'none', borderRadius: '50px' }}
        >
          Login with Google
        </Button>
        
        {/* Divider */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Divider sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary" sx={{ mx: 2 }}>
                or
            </Typography>
            <Divider sx={{ flexGrow: 1 }} />
        </Box>

        {/* 2. Login with Email Form */}
        <TextField
          label="Email Address"
          type="email"
          fullWidth
          required
          margin="normal"
          variant="outlined"
        />
        
        {/* PASSWORD FIELD - UPDATED */}
        <TextField
          label="Password"
          // Toggle the type based on showPassword state
          type={showPassword ? 'text' : 'password'} 
          fullWidth
          required
          margin="normal"
          variant="outlined"
          sx={{ mb: 3 }}
          // InputProps contains the Adornment
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                  color="inherit"
                >
                  {/* Show the appropriate icon */}
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          color="secondary" 
          sx={{ mt: 1, textTransform: 'none', borderRadius: '50px', fontWeight: 700 }}
        >
          Login
        </Button>

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <MuiLink component={Link} href="/forgot-password" variant="body2" color="text.secondary" underline="hover">
            Forgot Password?
          </MuiLink>
          
          <Typography variant="body2" color="text.primary">
            New here? 
            <MuiLink component={Link} href="/signup" color="primary.main" sx={{ ml: 0.5 }} underline="hover">
              Sign Up
            </MuiLink>
          </Typography>
        </Box>
        
      </Paper>
    </Box>
  );
};

export default LoginCard;