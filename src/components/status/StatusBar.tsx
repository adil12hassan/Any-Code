import type { CursorPosition } from "../../types/editor";

interface StatusBarProps {
    activeFileName: string | null;
    languageLabel: string | null;
    cursorPosition: CursorPosition | null;
    isDirty: boolean;
}

export function StatusBar({
    activeFileName,
    languageLabel,
    cursorPosition,
    isDirty,
}: StatusBarProps) {
    return (
        <footer className="flex h-6 items-center justify-between border-t border-ide-border bg-ide-status px-3 text-ide-xs text-ide-muted">
            <div className="flex min-w-0 items-center gap-3">
                <span className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-ide-success" />
                    Ready
                </span>
                {activeFileName && (
                    <span className="truncate">
                        {activeFileName}
                        {isDirty ? " • Unsaved" : ""}
                    </span>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-3">
                {cursorPosition && (
                    <span>
                        Ln {cursorPosition.line}, Col {cursorPosition.column}
                    </span>
                )}
                <span className="hidden sm:inline">UTF-8</span>
                <span className="hidden md:inline">CRLF</span>
                <span className="hidden md:inline">Spaces: 2</span>
                <span>{languageLabel ?? "No file open"}</span>
            </div>
        </footer>
    );
}