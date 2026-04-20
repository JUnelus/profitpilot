import React from "react";
import { DollarSign, Wallet, Rocket } from "lucide-react";
import { NICHE_IDEAS } from "../../data/constants";
import { currency } from "../../utils/format";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";

const ICONS = {
    "Cashback Hub": DollarSign,
    Microtasks: Wallet,
    "Creator Tools": Rocket,
};

const NicheCard = React.memo(function NicheCard({ idea }) {
    const Icon = ICONS[idea.name] || Rocket;
    return (
        <div className="rounded-xl border p-4 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 transition-colors hover:shadow-md">
            <div className="text-sm flex items-center gap-2 font-medium text-neutral-900 dark:text-neutral-100">
                <Icon className="w-4 h-4" aria-hidden="true" /> {idea.name}
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{idea.desc}</div>
            <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                Example monthly revenue potential:{" "}
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                    {currency(idea.mo)}
                </span>
            </div>
        </div>
    );
});

export default function NicheIdeas() {
    return (
        <Card className="dark:bg-neutral-900 dark:border-neutral-700">
            <CardHeader className="dark:border-neutral-700">
                <Rocket className="w-5 h-5 text-neutral-600 dark:text-neutral-400" aria-hidden="true" />
                <CardTitle className="dark:text-neutral-50">Proven Niches</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-3 gap-3" role="list" aria-label="Niche ideas">
                    {NICHE_IDEAS.map((idea, idx) => (
                        <div key={idx} role="listitem">
                            <NicheCard idea={idea} />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

