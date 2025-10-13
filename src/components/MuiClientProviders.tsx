'use client'; 

import * as React from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { CacheProvider as EmotionCacheProvider } from '@emotion/react'; // Renamed to avoid conflict
import createCache from '@emotion/cache';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import theme from '@/app/theme'; // Import our custom theme

// --- Custom Emotion Cache Registry ---

// Create the Emotion cache with a unique key
const createEmotionCache = () => {
  const cache = createCache({ key: 'mui', prepend: true });
  cache.compat = true; // Important for maximum compatibility
  return cache;
};

// Component that collects and injects the server-rendered styles
const StyleRegistry = ({ children }: { children: React.ReactNode }) => {
  const [cache] = React.useState(createEmotionCache);
  
  // Custom hook to insert collected styles into the head during SSR
  useServerInsertedHTML(() => {
    const serialized = Object.values(cache.inserted).join('');
    
    if (serialized.length === 0) return null;

    return (
      <style
        data-emotion={`${cache.key} ${Object.keys(cache.inserted).join(' ')}`}
        dangerouslySetInnerHTML={{ __html: serialized }}
      />
    );
  });

  return (
    // We use the CacheProvider from @emotion/react directly
    <EmotionCacheProvider value={cache}>
      {children}
    </EmotionCacheProvider>
  );
};

// --- Main Client Providers Component ---

interface MuiClientProvidersProps {
  children: React.ReactNode;
}

/**
 * MuiClientProviders Component.
 * Now uses a custom StyleRegistry to ensure styles generated during 
 * SSR match those on the client, fixing the hydration error.
 */
const MuiClientProviders: React.FC<MuiClientProvidersProps> = ({ children }) => {
  return (
    <AppRouterCacheProvider>
      <StyleRegistry>
        <ThemeProvider theme={theme}>
          {children}
        </ThemeProvider>
      </StyleRegistry>
    </AppRouterCacheProvider>
  );
};

export default MuiClientProviders;