'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const LoadingBrain = dynamic(() => import('@/components/canvas/LoadingBrain'), {
  ssr: false,
});

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  return <LoadingBrain onComplete={onComplete} />;
}
