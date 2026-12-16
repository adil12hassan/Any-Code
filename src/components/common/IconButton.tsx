import type { ReactNode } from "react";

interface IconButtonProps {
    label: string;
    active?: boolean;
    disabled?: boolean;
    tooltipPosition?: "bottom" | "right";
    onClick: () => void;
    children: ReactNode;
}

export function IconButton({
    label,
    active = false,
    disabled = false,
    tooltipPosition = "bottom",
    onClick,
    children,
}: IconButtonProps) {
    const tooltipClasses =
        tooltipPosition === "right"
            ? "left-full top-1/2 ml-2 -translate-y-1/2"
            : "left-1/2 top-full mt-2 -translate-x-1/2";

    return (
        <button
            aria-label={label}
            aria-pressed={active}
            className={`group relative flex h-9 w-9 items-center justify-center rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent ${disabled ? "cursor-not-allowed opacity-40 hover:bg-transparent hover:text-ide-muted" : ""} ${active
                ? "bg-ide-active text-white"
                : "text-ide-muted hover:bg-ide-hover hover:text-ide-text"
                }`}
            onClick={onClick}
            type="button">
            {children}
            <span
                className={`pointer-events-none absolute z-50 hidden whitespace-nowrap rounded border border-ide-border bg-ide-sidebar px-2 py-1 text-ide-xs text-ide-text shadow-lg group-hover:block group-focus-visible:block ${tooltipClasses}`}>
                {label}
            </span>
        </button>
    );
}