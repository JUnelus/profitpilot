import * as React from "react";

export function Card({ className = "", ...props }) {
    return <div className={`rounded-2xl border border-neutral-200 bg-white shadow-lg ${className}`} {...props} />;
}
export function CardHeader({ className = "", ...props }) {
    return <div className={`border-b border-neutral-200 p-5 font-semibold flex items-center gap-2 ${className}`} {...props} />;
}
export function CardTitle({ className = "", ...props }) {
    return <h3 className={`text-lg font-semibold leading-none ${className}`} {...props} />; // eslint-disable-line jsx-a11y/heading-has-content
}
export function CardContent({ className = "", ...props }) {
    return <div className={`p-5 ${className}`} {...props} />;
}
