import { Icon } from "../common/icons";
import { IconButton } from "../common/IconButton";

interface ToolbarProps {
    sidebarVisible: boolean;
    panelVisible: boolean;
    onToggleSidebar: () => void;
    onTogglePanel: () => void;
}

export function Toolbar({
    sidebarVisible,
    panelVisible,
    onToggleSidebar,
    onTogglePanel,
}: ToolbarProps) {
    return (
        <header className="flex h-10 items-center justify-between border-b border-ide-border bg-ide-toolbar px-3">
            <div className="flex min-w-0 items-center gap-2">
                <div className="grid h-6 w-6 shrink-0 place-items-center rounded bg-ide-accent text-ide-sm font-bold text-white">
                    A
                </div>
                <span className="truncate font-semibold text-ide-text">Any-Code</span>
                <span className="hidden text-ide-muted sm:inline">Desktop IDE</span>
            </div>

            <div className="hidden text-ide-sm text-ide-muted md:block">Welcome</div>

            <div className="flex items-center gap-1">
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