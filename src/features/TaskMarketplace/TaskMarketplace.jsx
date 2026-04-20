import React, { useState, useCallback } from "react";
import { Wallet } from "lucide-react";
import { TASKS } from "../../data/constants";
import { currency } from "../../utils/format";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Switch } from "../../components/ui/switch";
import { Button } from "../../components/ui/button";

const TaskItem = React.memo(function TaskItem({ task }) {
    return (
        <div className="rounded-xl border p-4 flex items-center justify-between bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 transition-colors hover:shadow-md">
            <div>
                <div className="font-medium text-neutral-900 dark:text-neutral-100">{task.title}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    ETA {task.eta} • {task.remote ? "Remote" : "In person"}
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="text-green-600 dark:text-green-400 font-semibold">{currency(task.payout)}</div>
                <Button size="sm" aria-label={`Apply for ${task.title}`}>
                    Apply
                </Button>
            </div>
        </div>
    );
});

export default function TaskMarketplace() {
    const [onlyRemote, setOnlyRemote] = useState(true);

    const handleToggle = useCallback((checked) => setOnlyRemote(checked), []);

    const filtered = TASKS.filter((t) => (onlyRemote ? t.remote : true));

    return (
        <Card className="dark:bg-neutral-900 dark:border-neutral-700">
            <CardHeader className="dark:border-neutral-700">
                <Wallet className="w-5 h-5 text-neutral-600 dark:text-neutral-400" aria-hidden="true" />
                <CardTitle className="dark:text-neutral-50">Task Marketplace (Demo)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-3 mb-4">
                    <Switch
                        id="remote-toggle"
                        checked={onlyRemote}
                        onCheckedChange={handleToggle}
                        aria-label="Show remote tasks only"
                    />
                    <label htmlFor="remote-toggle" className="text-sm text-neutral-600 dark:text-neutral-400 cursor-pointer select-none">
                        Show remote-only
                    </label>
                </div>
                <div className="grid md:grid-cols-1 gap-3" role="list" aria-label="Available tasks">
                    {filtered.map((t) => (
                        <div key={t.id} role="listitem">
                            <TaskItem task={t} />
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center py-4">
                            No tasks match your filters.
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

