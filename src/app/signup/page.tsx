import React from 'react';
import SignUpCard from '@/components/auth/SignUpCard';

/**
 * The sign up route page component.
 * Renders the SignUpCard.
 */
export default function SignUpPage() {
  return (
    // The main layout (Header/Footer) will wrap this page from the global layout.
    <SignUpCard />
  );
}