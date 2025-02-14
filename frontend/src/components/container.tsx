import React from 'react';

export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center min-h-screen bg-gray-50 p-4">
      <div className='flex flex-col gap-3 w-full text-center' >
        {children}
      </div>
    </div>
  );
}