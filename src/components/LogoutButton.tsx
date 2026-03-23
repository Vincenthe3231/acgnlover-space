'use client';

import React from 'react';
import { useInvalidateAuthProfile } from '@/hooks/queries/useAuthProfile';

export default function LogoutButton() {
  const invalidateAuth = useInvalidateAuthProfile();

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const body = await res.json().catch(() => ({}));

      if (res.ok) {
        invalidateAuth();
        window.location.href = '/auth';
      } else {
        console.error('Logout failed', res.status, body);
        alert(`Logout failed: ${body?.error ?? res.statusText}`);
      }
    } catch (err) {
      console.error('Logout error', err);
      alert('Logout error');
    }
  };

  return (
    <button onClick={handleLogout} className="logout-button">
      Logout
    </button>
  );
}
