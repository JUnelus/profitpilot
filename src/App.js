import React, { lazy, Suspense } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ThemeToggle from "./features/ThemeToggle/ThemeToggle";

const RevenuePlanner = lazy(() => import("./features/RevenuePlanner/RevenuePlanner"));
const TaskMarketplace = lazy(() => import("./features/TaskMarketplace/TaskMarketplace"));
const ReferralLab = lazy(() => import("./features/ReferralLab/ReferralLab"));
const NicheIdeas = lazy(() => import("./features/NicheIdeas/NicheIdeas"));

export default function App() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900 transition-colors">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:rounded-md focus:shadow-lg focus:text-sm"
            >
                Skip to main content
            </a>

            <div className="max-w-6xl mx-auto px-4 py-10">
                <header className="mb-8" role="banner">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                                ProfitPilot{" "}
                                <span className="text-neutral-400 dark:text-neutral-500 font-normal">
                                    — money-making app MVP
                                </span>
                            </h1>
                            <p className="text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl">
                                Plan revenue, test niches, generate referral links, and showcase a simple task
                                marketplace — all in one lightweight MVP you can extend.
                            </p>
                        </div>
                        <ThemeToggle />
                    </div>
                </header>

                <main id="main-content" className="grid gap-6" role="main">
                    <ErrorBoundary>
                        <Suspense fallback={<LoadingSkeleton />}>
                            <RevenuePlanner />
                        </Suspense>
                    </ErrorBoundary>

                    <div className="grid md:grid-cols-2 gap-6">
                        <ErrorBoundary>
                            <Suspense fallback={<LoadingSkeleton />}>
                                <TaskMarketplace />
                            </Suspense>
                        </ErrorBoundary>
                        <ErrorBoundary>
                            <Suspense fallback={<LoadingSkeleton />}>
                                <ReferralLab />
                            </Suspense>
                        </ErrorBoundary>
                    </div>

                    <ErrorBoundary>
                        <Suspense fallback={<LoadingSkeleton />}>
                            <NicheIdeas />
                        </Suspense>
                    </ErrorBoundary>
                </main>

                <footer className="mt-10 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-6" role="contentinfo">
                    <p>
                        Built as a starter. Wire in auth, a database (Supabase/Firebase/Postgres), payments
                        (Stripe), and analytics when you're ready.
                    </p>
                    <p className="mt-1">&copy; {new Date().getFullYear()} ProfitPilot. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}
