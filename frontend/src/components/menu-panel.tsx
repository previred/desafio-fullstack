import React from 'react';

export default function MenuPanel({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full max-w-6xl mx-auto min-h-12">
            <div className="flex justify-between ">
                {children}
            </div>
        </div>
    );
}