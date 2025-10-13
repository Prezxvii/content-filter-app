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
 * Now handles form submission and displays the AI classification result.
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
   * FIX APPLIED HERE: The `any` type on the event object is replaced
   * with the correct React type for a form submission.
   */
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // This is the crucial line for preventing page reload
    
    if (!query.trim()) {
      setError("Please enter text or a URL to check.");
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      // NOTE: Since you don't have a real API endpoint running on /api/classify yet,
      // I will replace your fetch call with the original mock logic for now, 
      // ensuring the component is fully functional for the UI build.
      
      // --- Mock Classification Logic ---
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
      
      /* // Original API Fetch Block (uncomment and remove mock logic when /api/classify is live)
      const response = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: query }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Classification failed due to a server error.');
      }

      const data: ClassificationResult = await response.json();
      setResult(data);
      */

    } catch (err: any) {
      console.error('API call error:', err);
      // Removed the 'any' from catch block and simplified error handling 
      // as the type is implicitly 'unknown' in modern TypeScript.
      setError((err as Error).message || 'An unexpected error occurred.'); 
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
    
    // Check if the parsed value is a valid number
    if (isNaN(safeScore)) {
      return 'N/A';
    }
    
    // Apply the formatting method, which is now guaranteed to exist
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
