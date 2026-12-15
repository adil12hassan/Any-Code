export function EditorWorkspace() {
    return (
        <section className="flex min-h-0 flex-1 flex-col bg-ide-editor">
            <div className="flex h-9 shrink-0 items-end border-b border-ide-border bg-ide-toolbar px-2">
                <div className="flex h-9 items-center gap-2 border-x border-t border-ide-border bg-ide-editor px-3 text-ide-sm text-ide-text">
                    <span className="h-2 w-2 rounded-full bg-ide-accent" />
                    Welcome
                </div>
            </div>

            <div className="grid min-h-0 flex-1 place-items-center overflow-auto p-6">
                <div className="max-w-md text-center">
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-ide-border bg-ide-sidebar text-2xl font-bold text-ide-accent">
                        A
                    </div>
                    <h1 className="mt-4 text-2xl font-semibold text-ide-text">
                        Any-Code
                    </h1>
                    <p className="mt-2 text-ide-muted">
                        Your lightweight desktop development environment.
                    </p>
                    <p className="mt-4 text-ide-sm text-ide-muted">
                        Phase 1 layout shell. The editor and file explorer arrive in
                        Phase 2.
                    </p>
                </div>
            </div>
        </section>
    );
}