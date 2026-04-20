import React, { useCallback } from "react";

export default function ThemeToggle() {
    const [dark, setDark] = React.useState(() =>
        document.documentElement.classList.contains("dark")
    );

    React.useEffect(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            document.documentElement.classList.add("dark");
            setDark(true);
        }
    }, []);

    React.useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    const toggle = useCallback(() => setDark((d) => !d), []);

    return (
        <button
            onClick={toggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-auto rounded-full border border-neutral-200 dark:border-neutral-700 px-3 py-1 text-sm
                       hover:bg-neutral-100 dark:hover:bg-neutral-800
                       text-neutral-700 dark:text-neutral-300
                       transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2"
        >
            {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
    );
}


