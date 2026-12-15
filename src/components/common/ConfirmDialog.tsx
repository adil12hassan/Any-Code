interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmDialog({
    open,
    title,
    message,
    confirmLabel,
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    if (!open) {
        return null;
    }

    return (
        <div
            aria-modal="true"
            className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4"
            role="dialog"
        >
            <div className="w-full max-w-sm rounded-lg border border-ide-border bg-ide-sidebar p-4 shadow-2xl">
                <h2 className="font-semibold text-ide-text">{title}</h2>
                <p className="mt-2 text-ide-sm leading-5 text-ide-muted">{message}</p>

                <div className="mt-4 flex justify-end gap-2">
                    <button
                        className="rounded-md border border-ide-border px-3 py-1.5 text-ide-sm text-ide-text transition-colors hover:bg-ide-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                        onClick={onCancel}
                        type="button"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        className="rounded-md bg-ide-danger px-3 py-1.5 text-ide-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                        onClick={onConfirm}
                        type="button"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}