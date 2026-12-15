import { useState, type KeyboardEvent } from "react";
import type { FileEntry } from "../../types/files";
import { Icon } from "../common/icons";

interface FileExplorerProps {
    entries: FileEntry[];
    activeFilePath: string | null;
    onOpenFile: (entry: FileEntry) => void;
}

const defaultExpandedPaths = [
    "any-code",
    "any-code/src",
    "any-code/src/components",
];

export function FileExplorer({
    entries,
    activeFilePath,
    onOpenFile,
}: FileExplorerProps) {
    const [selectedPath, setSelectedPath] = useState<string | null>(null);
    const [expandedPaths, setExpandedPaths] =
        useState<string[]>(defaultExpandedPaths);

    const toggleFolder = (path: string) => {
        setExpandedPaths((currentPaths) =>
            currentPaths.includes(path)
                ? currentPaths.filter((candidate) => candidate !== path)
                : [...currentPaths, path],
        );
    };

    const handleFileKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        entry: FileEntry,
    ) => {
        if (event.key === "Enter") {
            onOpenFile(entry);
        }
    };

    const renderEntry = (entry: FileEntry, depth: number) => {
        const isFolder = entry.type === "folder";
        const isExpanded = expandedPaths.includes(entry.path);
        const isSelected = selectedPath === entry.path;
        const isActive = activeFilePath === entry.path;

        return (
            <div key={entry.id}>
                <button
                    aria-expanded={isFolder ? isExpanded : undefined}
                    className={`flex h-7 w-full items-center gap-1.5 pr-2 text-left text-ide-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent ${isActive
                            ? "bg-ide-active text-white"
                            : isSelected
                                ? "bg-ide-hover text-ide-text"
                                : "text-ide-muted hover:bg-ide-hover hover:text-ide-text"
                        }`}
                    onClick={() => {
                        setSelectedPath(entry.path);

                        if (isFolder) {
                            toggleFolder(entry.path);
                        }
                    }}
                    onDoubleClick={() => {
                        if (!isFolder) {
                            onOpenFile(entry);
                        }
                    }}
                    onKeyDown={(event) => {
                        if (!isFolder) {
                            handleFileKeyDown(event, entry);
                        }
                    }}
                    style={{ paddingLeft: `${depth * 12 + 8}px` }}
                    title={entry.path}
                    type="button"
                >
                    {isFolder ? (
                        <Icon
                            className={`h-3.5 w-3.5 shrink-0 transition-transform ${isExpanded ? "rotate-90" : ""
                                }`}
                            name="chevron-right"
                        />
                    ) : (
                        <span className="w-3.5 shrink-0" />
                    )}

                    <Icon
                        className={`h-4 w-4 shrink-0 ${isFolder ? "text-ide-accent" : "text-ide-muted"
                            }`}
                        name={isFolder ? "folder" : "file"}
                    />
                    <span className="truncate">{entry.name}</span>
                </button>

                {isFolder &&
                    isExpanded &&
                    entry.children?.map((child) => renderEntry(child, depth + 1))}
            </div>
        );
    };

    if (entries.length === 0) {
        return (
            <div className="p-3 text-ide-sm text-ide-muted">
                Loading mock workspace…
            </div>
        );
    }

    return (
        <div className="min-h-0 flex-1 overflow-y-auto py-1">
            {entries.map((entry) => renderEntry(entry, 0))}
            <p className="px-3 py-2 text-ide-xs text-ide-muted">
                Double-click a file to open it. Mock workspace.
            </p>
        </div>
    );
}