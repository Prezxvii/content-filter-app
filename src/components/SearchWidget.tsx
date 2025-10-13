'use client';

import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  InputAdornment, 
  CircularProgress,
  Typography,
  Alert,
  Snackbar
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import BlockIcon from '@mui/icons-material/Block';

// Define the shape of the classification result
interface ClassificationResult {
  safety_score: number | string; 
  category: 'Safe' | 'Warning' | 'Blocked';
  reason: string;
}

/**
 * SearchWidget Component.
 * Handles user input, classification request, and result display.
 */
const SearchWidget: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Helper to determine MUI color based on safety category
  const getColor = (category: string) => {
    switch (category) {
      case 'Safe': return 'success';
      case 'Warning': return 'warning';
      case 'Blocked': return 'error';
      default: return 'info';
    }
  };

  /**
   * Handles form submission, replacing the 'any' type in the event 
   * handler and fixing the 'any' type in the catch block.
   */
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevents page reload on form submit
    
    if (!query.trim()) {
      setError("Please enter text or a URL to check.");
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      // --- Mock Classification Logic (Replace with real API fetch later) ---
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API latency

      // Mock scoring logic
      const score = Math.random() * 10;
      let category: 'Safe' | 'Warning' | 'Blocked';
      let reason: string;

      if (score >= 7.0) {
          category = 'Safe';
          reason = 'Classification complete. Content is benign and poses minimal risk.';
      } else if (score >= 3.0) {
          category = 'Warning';
          reason = 'Moderate risk detected. Contains strong language or questionable context.';
      } else {
          category = 'Blocked';
          reason = 'High-risk content detected. Violates core safety policies.';
      }
      
      const mockResult: ClassificationResult = { 
          safety_score: score, 
          category, 
          reason 
      };
      setResult(mockResult);
      // --- End Mock Classification Logic ---

    } catch (err) { // FIX: Removed 'err: any' and replaced it with 'err' (unknown type)
      console.error('API call error:', err);
      
      // FIX: Safely check if the error is an Error object to get the message
      const errorMessage = (err instanceof Error) ? err.message : 'An unexpected error occurred.';

      setError(errorMessage);
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResult(null);
  };

  // Helper function to safely parse and format the score
  const formatSafetyScore = (score: number | string) => {
    const safeScore = parseFloat(score.toString());
    
    if (isNaN(safeScore)) {
      return 'N/A';
    }
    
    return safeScore.toFixed(1);
  };

  return (
    <Box>
      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          width: '100%' 
        }}
      >
        <TextField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter keywords, a URL, or text to check for safety..."
          fullWidth
          disabled={loading}
          sx={{
            maxWidth: 600,
            
            // Custom styling for the main input field
            '& .MuiOutlinedInput-root': {
              borderRadius: '50px',
              height: '60px',
              paddingRight: '10px',
              backgroundColor: 'white',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'border-color 0.3s ease',
              '&.Mui-focused fieldset': {
                borderColor: 'primary.main', // Cyan focus border
                borderWidth: '2px',
              },
              '& fieldset': {
                borderColor: '#eee',
              },
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start" sx={{ pl: 1 }}>
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {query.length > 0 && !loading && (
                    <Button
                        onClick={handleClear}
                        sx={{ minWidth: 0, p: 0, mr: 1, color: 'text.secondary' }}
                    >
                        <CloseIcon fontSize="small" />
                    </Button>
                )}
                <Button
                  type="submit"
                  variant="contained"
                  color="primary" // Cyan button
                  disabled={loading}
                  sx={{ 
                    height: '48px', 
                    borderRadius: '50px', 
                    px: 3, 
                    fontWeight: 600,
                    textTransform: 'none'
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Check'}
                </Button>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Result Display Box */}
      {result && (
        <Alert
          severity={getColor(result.category)}
          iconMapping={{
            success: <CheckCircleIcon fontSize="inherit" />,
            warning: <WarningIcon fontSize="inherit" />,
            error: <BlockIcon fontSize="inherit" />,
          }}
          sx={{ 
            mt: 4, 
            maxWidth: 600, 
            mx: 'auto', 
            textAlign: 'left',
            borderRadius: '8px',
            border: `1px solid`,
            borderColor: (theme) => theme.palette[getColor(result.category)].main,
          }}
        >
          <Typography variant="body1" fontWeight={700}>
            {result.category} - Safety Score: {formatSafetyScore(result.safety_score)}/10.0
          </Typography>
          <Typography variant="body2" color="text.secondary">
            **Reason:** {result.reason}
          </Typography>
        </Alert>
      )}

      {/* Error Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SearchWidget;
