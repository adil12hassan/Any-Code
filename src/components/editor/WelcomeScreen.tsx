export function WelcomeScreen() {
    return (
        <div className="grid min-h-0 flex-1 place-items-center overflow-auto bg-ide-editor p-6">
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
                    Double-click a file in the mock explorer to open it in the editor.
                </p>
            </div>
        </div>
    );
}