import * as React from "react";

export const Input = React.forwardRef(({ className, ...props }, ref) => {
    return (
        <input
            ref={ref}
            className={`flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${className}`}
            {...props}
        />
    );
});
Input.displayName = "Input";
