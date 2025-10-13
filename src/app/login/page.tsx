import React from 'react';
import LoginCard from '@/components/auth/LoginCard';

/**
 * The login route page component.
 * Renders the LoginCard.
 */
export default function LoginPage() {
  return (
    // The main layout (Header/Footer) will wrap this page from the global layout.
    <LoginCard />
  );
}