import React from "react";

export default function LoadingSkeleton() {
    return (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 shadow-lg animate-pulse" role="status" aria-label="Loading">
            <div className="border-b border-neutral-200 dark:border-neutral-700 p-5 flex items-center gap-2">
                <div className="h-5 w-5 rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-5 w-32 rounded bg-neutral-200 dark:bg-neutral-700" />
            </div>
            <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="rounded-2xl p-4 border border-neutral-200 dark:border-neutral-700">
                            <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-neutral-700 mb-2" />
                            <div className="h-6 w-16 rounded bg-neutral-200 dark:bg-neutral-700" />
                        </div>
                    ))}
                </div>
                <div className="h-10 w-full rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-24 w-full rounded bg-neutral-200 dark:bg-neutral-700" />
            </div>
            <span className="sr-only">Loading content…</span>
        </div>
    );
}

