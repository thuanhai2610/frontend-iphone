'use client';

import { Suspense } from 'react';
import VerifyOTPPage from './VerifyPage';

export default function VerifyOTP() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTPPage />
    </Suspense>
  );
}
