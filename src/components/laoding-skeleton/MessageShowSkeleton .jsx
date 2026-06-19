import React from 'react';

const MessageShowSkeleton = () => {
    return (
        <div className="w-full max-w-lg rounded-lg border border-slate-700 bg-slate-900 text-white shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-700 px-5 py-4">
                <div className="h-5 w-40 animate-pulse rounded bg-slate-700" />
                <div className="h-5 w-5 animate-pulse rounded bg-slate-700" />
            </div>

            {/* Body */}
            <div className="space-y-5 px-6 py-6">
                {/* Email Label */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-16 animate-pulse rounded bg-slate-700" />
                    </div>

                    {/* Email Input Skeleton */}
                    <div className="h-12 w-full animate-pulse rounded-md border border-blue-500/40 bg-slate-800" />
                </div>

                {/* Message Label */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-24 animate-pulse rounded bg-slate-700" />
                    </div>

                    {/* Message Box Skeleton */}
                    <div className="space-y-3 rounded-md border border-blue-500/40 bg-slate-800 p-4">
                        <div className="h-4 w-full animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-11/12 animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-10/12 animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-700" />
                        <div className="h-4 w-8/12 animate-pulse rounded bg-slate-700" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessageShowSkeleton;