import type { PointerEvent as ReactPointerEvent } from "react";

interface ResizeHandleProps {
    orientation: "vertical" | "horizontal";
    label: string;
    onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
}

export function ResizeHandle({
    orientation,
    label,
    onPointerDown,
}: ResizeHandleProps) {
    const orientationClasses =
        orientation === "vertical"
            ? "w-1 cursor-col-resize"
            : "h-1 cursor-row-resize";

    return (
        <div
            aria-hidden="true"
            className={`shrink-0 touch-none select-none bg-transparent transition-colors hover:bg-ide-accent/70 active:bg-ide-accent ${orientationClasses}`}
            onPointerDown={onPointerDown}
            title={label}
        />
    );
}