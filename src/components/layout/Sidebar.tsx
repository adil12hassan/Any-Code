import type { ActivityId } from "../../types/layout";
import type { FileEntry } from "../../types/files";
import { FileExplorer } from "../explorer/FileExplorer";

interface SidebarContent {
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
}

interface SidebarProps {
    activity: ActivityId;
    width: number;
    fileTree: FileEntry[];
    activeFilePath: string | null;
    onOpenFile: (entry: FileEntry) => void;
}

const sidebarContent: Record<ActivityId, SidebarContent> = {
    explorer: {
        title: "Explorer",
        description: "Browse and open project files.",
        emptyTitle: "No folder open",
        emptyDescription: "The mock file explorer is loading.",
    },
    search: {
        title: "Search",
        description: "Search across the current workspace.",
        emptyTitle: "Search is not available yet",
        emptyDescription: "The mock search interface arrives in Phase 3.",
    },
    "source-control": {
        title: "Source Control",
        description: "Review changed and staged files.",
        emptyTitle: "No repository loaded",
        emptyDescription: "The mock source-control view arrives in Phase 3.",
    },
    run: {
        title: "Run",
        description: "Choose a run configuration.",
        emptyTitle: "No run configuration",
        emptyDescription: "The mock run interface arrives in Phase 3.",
    },
    setup: {
        title: "Setup",
        description: "Manage language packs and tools.",
        emptyTitle: "Setup is not available yet",
        emptyDescription: "Language-pack setup arrives in Phase 4.",
    },
    settings: {
        title: "Settings",
        description: "Customize the editor and interface.",
        emptyTitle: "Settings are not available yet",
        emptyDescription: "Theme and editor settings arrive in Phase 4.",
    },
};

export function Sidebar({
    activity,
    width,
    fileTree,
    activeFilePath,
    onOpenFile,
}: SidebarProps) {
    const content = sidebarContent[activity];

    return (
        <aside
            className="flex shrink-0 flex-col border-r border-ide-border bg-ide-sidebar"
            style={{ width }}
        >
            <div className="flex h-9 shrink-0 items-center px-3">
                <h2 className="text-ide-xs font-semibold uppercase tracking-wider text-ide-muted">
                    {content.title}
                </h2>
            </div>

            {activity === "explorer" ? (
                <FileExplorer
                    activeFilePath={activeFilePath}
                    entries={fileTree}
                    onOpenFile={onOpenFile}
                />
            ) : (
                <div className="min-h-0 flex-1 overflow-y-auto p-3">
                    <p className="mb-3 text-ide-sm text-ide-muted">
                        {content.description}
                    </p>
                    <div className="rounded-md border border-dashed border-ide-border bg-ide-bg/40 p-3">
                        <p className="font-medium text-ide-text">{content.emptyTitle}</p>
                        <p className="mt-1 text-ide-sm text-ide-muted">
                            {content.emptyDescription}
                        </p>
                    </div>
                </div>
            )}
        </aside>
    );
}