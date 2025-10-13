import { createTheme } from '@mui/material/styles';

// Define the core Cyan color for easy reference
const CYAN_ACCENT = '#00BCD4'; // A vibrant Cyan/Light Blue

/**
 * Custom Material UI Theme Configuration (Monochromatic with Cyan Accent).
 * Palette: Cyan (Accent), Black, White, Gray.
 */
const theme = createTheme({
  palette: {
    mode: 'light', 
    primary: {
      main: CYAN_ACCENT, // The vibrant Cyan accent color
      light: '#4FF1FF', 
      dark: '#008394',
      contrastText: '#FFFFFF', // White text on Cyan elements
    },
    // The "Black" color will now be used for structural and high-contrast text elements
    secondary: {
      main: '#000000', // Black
      light: '#333333',
      dark: '#000000',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FFFFFF', // Pure White background
      paper: '#F5F5F5', // Off-white for cards/surfaces
    },
    text: {
      primary: '#000000', // Black for main text
      secondary: '#666666', // Dark gray for descriptive text
    },
  },
  typography: {
    fontFamily: [
      'Helvetica Neue',
      'Arial',
      'sans-serif',
      'Roboto',
    ].join(','),
    h2: {
      fontWeight: 600, 
      fontSize: '4rem', 
    },
    h5: {
      fontWeight: 400,
    }
  },
  components: {
    // Style the AppBar (Header)
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          boxShadow: 'none',
          color: '#000000', // Black text/icons on the transparent header
        },
      },
    },
    // Style buttons for the rounded, high-contrast look
    MuiButton: {
        styleOverrides: {
            root: {
                borderRadius: '50px',
            },
            // Outlined buttons will now use the black color
            outlined: {
                borderColor: '#000000',
                color: '#000000',
                '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                    borderColor: '#000000',
                }
            },
            // Contained buttons (like 'Contact Us') will use the Black color for high contrast
            contained: {
                backgroundColor: '#000000',
                color: '#FFFFFF',
                '&:hover': {
                    backgroundColor: '#333333',
                }
            }
        }
    }
  }
});

export default theme;