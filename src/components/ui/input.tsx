import * as React from "react"

import { cn } from "~/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    "flex h-11 w-full rounded-lg border-2 border-slate-200 bg-white/70 backdrop-blur-sm px-4 py-2 text-base shadow-sm transition-all duration-200",
                    "placeholder:text-slate-400",
                    "focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none focus:bg-white",
                    "hover:border-slate-300",
                    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50",
                    "dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500",
                    "dark:focus:border-violet-400 dark:focus:ring-violet-400/20 dark:hover:border-slate-600",
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Input.displayName = "Input"

export { Input }
