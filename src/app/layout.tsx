// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css'; 
import MuiClientProviders from '@/components/MuiClientProviders';
import AppLayout from '@/components/layout/AppLayout';
// import { motion } from 'framer-motion'; // <-- REMOVE THIS IMPORT
import React from 'react';

// Import the new Client Wrapper
import PageTransitionWrapper from '@/components/PageTransitionWrapper';

// REMOVE THE pageVariants definition

export const metadata: Metadata = {
  title: 'Content Blocker App',
  description: 'Safe browsing and content filtering for all ages.',
};

/**
 * RootLayout component wraps all pages. (This remains a Server Component)
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MuiClientProviders> 
          <AppLayout>
            {/* WRAPPER IS NOW A SEPARATE CLIENT COMPONENT */}
            <PageTransitionWrapper>
              {children}
            </PageTransitionWrapper>
          </AppLayout>
        </MuiClientProviders>
      </body>
    </html>
  );
}