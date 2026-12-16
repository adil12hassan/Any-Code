import type { ReactNode } from "react";

export type IconName =
    | "explorer"
    | "search"
    | "source-control"
    | "run"
    | "setup"
    | "settings"
    | "sidebar"
    | "panel"
    | "close"
    | "terminal"
    | "problems"
    | "output"
    | "folder"
    | "file"
    | "chevron-right"
    | "open-file"
    | "save";

interface IconProps {
    name: IconName;
    className?: string;
}

const iconPaths: Record<IconName, ReactNode> = {
    explorer: (
        <>
            <path d="M8 3h7l4 4v14H8z" />
            <path d="M15 3v4h4" />
            <path d="M5 7v14h11" />
        </>
    ),
    search: (
        <>
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 5 5" />
        </>
    ),
    "source-control": (
        <>
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="6" cy="18" r="2.5" />
            <circle cx="18" cy="8" r="2.5" />
            <path d="M6 8.5v7" />
            <path d="M18 10.5c0 4.5-6 3.5-9 5" />
        </>
    ),
    run: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none" />
        </>
    ),
    setup: (
        <>
            <path d="m12 3 8 4v10l-8 4-8-4V7l8-4Z" />
            <path d="m4 7 8 4 8-4" />
            <path d="M12 11v10" />
        </>
    ),
    settings: (
        <>
            <path d="M4 7h9" />
            <path d="M17 7h3" />
            <circle cx="15" cy="7" r="2" />
            <path d="M4 17h3" />
            <path d="M11 17h9" />
            <circle cx="9" cy="17" r="2" />
        </>
    ),
    sidebar: (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
        </>
    ),
    panel: (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 15h18" />
        </>
    ),
    close: (
        <>
            <path d="m6 6 12 12" />
            <path d="m18 6-12 12" />
        </>
    ),
    terminal: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m7 9 3 3-3 3" />
            <path d="M13 15h4" />
        </>
    ),
    problems: (
        <>
            <path d="M12 4 2.8 20h18.4L12 4Z" />
            <path d="M12 10v5" />
            <path d="M12 18h.01" />
        </>
    ),
    output: (
        <>
            <path d="M8 6h13" />
            <path d="M8 12h13" />
            <path d="M8 18h13" />
            <path d="M3.5 6h.01" />
            <path d="M3.5 12h.01" />
            <path d="M3.5 18h.01" />
        </>
    ),
    folder: (
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    ),
    file: (
        <>
            <path d="M7 3h7l4 4v14H7z" />
            <path d="M14 3v4h4" />
        </>
    ),
    "chevron-right": <path d="m9 6 6 6-6 6" />,
    "open-file": (
        <>
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
            <path d="M12 11v6" />
            <path d="m9.5 13.5 2.5-2.5 2.5 2.5" />
        </>
    ),
    save: (
        <>
            <path d="M5 3h12l4 4v14H5z" />
            <path d="M8 3v5h8V3" />
            <path d="M8 21v-7h8v7" />
        </>
    ),
};

export function Icon({ name, className = "h-5 w-5" }: IconProps) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
            viewBox="0 0 24 24"
        >
            {iconPaths[name]}
        </svg>
    );
}