import React from 'react';

export default function LoadingSpinner() {
    return (
        <div className="flex justify-center items-center py-10">
            <div className="animate-spin rounded-full h-6 w-6 border-t-4 border-blue-500 border-solid"></div>
        </div>
    );
}