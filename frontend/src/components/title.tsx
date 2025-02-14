import React from 'react';

export default function Title({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-xl font-semibold mb-4">{children}</h1>
  );
}