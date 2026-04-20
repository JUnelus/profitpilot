import React, { useMemo, useState, useCallback, useId } from "react";
import { CheckCircle2, Share2, Copy, Download } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

const REFERRAL_DOMAIN = process.env.REACT_APP_REFERRAL_DOMAIN || "https://profitpilot.app";

export default function ReferralLab() {
    const [username, setUsername] = useState("jimmy");
    const [copied, setCopied] = useState(false);
    const inputId = useId();

    const code = useMemo(() => Math.random().toString(36).slice(2, 8), []);
    const link = `${REFERRAL_DOMAIN}/r/${username}?c=${code}`;

    const handleUsernameChange = useCallback((e) => {
        // Sanitize: allow only alphanumeric, underscores, hyphens
        const sanitized = e.target.value.replace(/[^a-zA-Z0-9_-]/g, "");
        setUsername(sanitized);
    }, []);

    const copyLink = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers
            const textarea = document.createElement("textarea");
            textarea.value = link;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }, [link]);

    const save = useCallback(() => {
        const payload = { username, code, createdAt: new Date().toISOString() };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `referral_${username}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }, [username, code]);

    return (
        <Card className="dark:bg-neutral-900 dark:border-neutral-700">
            <CardHeader className="dark:border-neutral-700">
                <Share2 className="w-5 h-5 text-neutral-600 dark:text-neutral-400" aria-hidden="true" />
                <CardTitle className="dark:text-neutral-50">Referral Lab</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid sm:grid-cols-3 gap-3 items-end mb-4">
                    <div className="sm:col-span-2">
                        <label htmlFor={inputId} className="text-sm text-neutral-600 dark:text-neutral-400 mb-1 block">
                            Your handle
                        </label>
                        <Input
                            id={inputId}
                            value={username}
                            onChange={handleUsernameChange}
                            placeholder="yourname"
                            maxLength={30}
                            aria-describedby="handle-hint"
                        />
                        <p id="handle-hint" className="text-xs text-neutral-400 mt-1">
                            Letters, numbers, hyphens, and underscores only.
                        </p>
                    </div>
                    <Button onClick={save} aria-label="Export referral code as JSON">
                        <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                        Export Code
                    </Button>
                </div>
                <div className="rounded-xl border p-4 bg-neutral-50 dark:bg-neutral-800 text-sm border-neutral-200 dark:border-neutral-700">
                    <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-green-500" aria-hidden="true" /> Your referral link
                    </div>
                    <div className="font-mono text-xs mt-2 break-all text-neutral-900 dark:text-neutral-100">
                        {link}
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                        <Button variant="outline" size="sm" onClick={copyLink} aria-label="Copy referral link">
                            <Copy className="w-3 h-3 mr-1" aria-hidden="true" />
                            {copied ? "Copied!" : "Copy"}
                        </Button>
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                        Hook to a backend later to track clicks, installs, payouts.
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

