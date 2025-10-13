import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        py: 2,
        mt: 'auto',
        borderTop: '1px solid #ddd',
        color: 'text.secondary',
        bgcolor: 'background.paper',
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} Safe-Net AI. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;



