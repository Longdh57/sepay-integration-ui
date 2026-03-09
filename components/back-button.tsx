'use client';

import { useRouter } from 'next/navigation';

interface Props {
  label: string;
  className?: string;
}

export function BackButton({ label, className }: Props) {
  const router = useRouter();
  return (
    <button type="button" onClick={() => router.back()} className={className}>
      {label}
    </button>
  );
}
