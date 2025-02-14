import React from 'react';

export default function MenuContainer({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-md min-h-40">
            {children}
        </div>
    );
}