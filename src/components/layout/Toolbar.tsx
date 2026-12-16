import { Icon } from "../common/icons";
import { IconButton } from "../common/IconButton";

interface ToolbarProps {
    sidebarVisible: boolean;
    panelVisible: boolean;
    canSave: boolean;
    canSaveAs: boolean;
    isFileOperationRunning: boolean;
    onOpenFiles: () => void;
    onSave: () => void;
    onSaveAs: () => void;
    onToggleSidebar: () => void;
    onTogglePanel: () => void;
}

export function Toolbar({
    sidebarVisible,
    panelVisible,
    canSave,
    canSaveAs,
    isFileOperationRunning,
    onOpenFiles,
    onSave,
    onSaveAs,
    onToggleSidebar,
    onTogglePanel,
}: ToolbarProps) {
    const fileButtonClasses =
        "flex h-8 items-center gap-1.5 rounded-md px-2 text-ide-sm text-ide-muted transition-colors hover:bg-ide-hover hover:text-ide-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ide-muted";

    return (
        <header className="flex h-10 items-center justify-between border-b border-ide-border bg-ide-toolbar px-3">
            <div className="flex min-w-0 items-center gap-2">
                <div className="grid h-6 w-6 shrink-0 place-items-center rounded bg-ide-accent text-ide-sm font-bold text-white">
                    A
                </div>
                <span className="truncate font-semibold text-ide-text">Any-Code</span>
                <span className="hidden text-ide-muted sm:inline">Desktop IDE</span>
            </div>

            <div className="flex items-center gap-1">
                <button
                    className={fileButtonClasses}
                    disabled={isFileOperationRunning}
                    onClick={onOpenFiles}
                    type="button"
                >
                    <Icon className="h-4 w-4" name="open-file" />
                    <span className="hidden md:inline">Open</span>
                </button>

                <button
                    className={fileButtonClasses}
                    disabled={!canSave || isFileOperationRunning}
                    onClick={onSave}
                    type="button"
                >
                    <Icon className="h-4 w-4" name="save" />
                    <span className="hidden md:inline">Save</span>
                </button>

                <button
                    className={fileButtonClasses}
                    disabled={!canSaveAs || isFileOperationRunning}
                    onClick={onSaveAs}
                    type="button"
                >
                    <span className="hidden lg:inline">Save As</span>
                    <span className="lg:hidden">As</span>
                </button>

                <span className="mx-1 h-5 w-px bg-ide-border" />

                <IconButton
                    active={sidebarVisible}
                    label="Toggle sidebar"
                    onClick={onToggleSidebar}
                >
                    <Icon className="h-5 w-5" name="sidebar" />
                </IconButton>

                <IconButton
                    active={panelVisible}
                    label="Toggle bottom panel"
                    onClick={onTogglePanel}
                >
                    <Icon className="h-5 w-5" name="panel" />
                </IconButton>
            </div>
        </header>
    );
}