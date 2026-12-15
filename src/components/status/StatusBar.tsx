export function StatusBar() {
    return (
        <footer className="flex h-6 items-center justify-between border-t border-ide-border bg-ide-status px-3 text-ide-xs text-ide-muted">
            <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-ide-success" />
                    Ready
                </span>
                <span className="hidden sm:inline">Phase 1 layout</span>
            </div>

            <div className="flex items-center gap-3">
                <span>No file open</span>
                <span className="hidden sm:inline">UTF-8</span>
                <span className="hidden md:inline">CRLF</span>
                <span className="hidden md:inline">Spaces: 2</span>
            </div>
        </footer>
    );
}