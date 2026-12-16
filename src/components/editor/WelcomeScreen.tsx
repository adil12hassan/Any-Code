import { Icon } from "../common/icons";

interface WelcomeScreenProps {
    onOpenFiles: () => void;
}

export function WelcomeScreen({ onOpenFiles }: WelcomeScreenProps) {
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
                    Open a real file from your computer, or double-click a file in the
                    mock explorer.
                </p>
                <button
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-ide-accent px-4 py-2 text-ide-sm font-medium text-white transition-colors hover:bg-ide-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                    onClick={onOpenFiles}
                    type="button"
                >
                    <Icon className="h-4 w-4" name="open-file" />
                    Open File
                </button>
            </div>
        </div>
    );
}