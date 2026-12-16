import {
    useEffect,
    useState,
    type PointerEvent as ReactPointerEvent,
} from "react";
import { useEditorTabs } from "../../hooks/useEditorTabs";
import {
    openTextFiles,
    saveTextFile,
    saveTextFileAs,
} from "../../services/fileService";
import { fileTreeService } from "../../services/fileTreeService";
import type { CursorPosition } from "../../types/editor";
import type { FileEntry } from "../../types/files";
import type { ActivityId, PanelTabId } from "../../types/layout";
import { ConfirmDialog } from "../common/ConfirmDialog";
import { BottomPanel } from "../panel/BottomPanel";
import { StatusBar } from "../status/StatusBar";
import { ActivityBar } from "./ActivityBar";
import { EditorWorkspace } from "./EditorWorkspace";
import { ResizeHandle } from "./ResizeHandle";
import { Sidebar } from "./Sidebar";
import { Toolbar } from "./Toolbar";

const STORAGE_KEYS = {
    activeActivity: "any-code:active-activity",
    sidebarVisible: "any-code:sidebar-visible",
    sidebarWidth: "any-code:sidebar-width",
    panelVisible: "any-code:panel-visible",
    panelHeight: "any-code:panel-height",
} as const;

const DEFAULT_SIDEBAR_WIDTH = 250;
const MIN_SIDEBAR_WIDTH = 180;
const MAX_SIDEBAR_WIDTH = 450;

const DEFAULT_PANEL_HEIGHT = 200;
const MIN_PANEL_HEIGHT = 120;

function clamp(value: number, minimum: number, maximum: number): number {
    return Math.min(Math.max(value, minimum), maximum);
}

function readStoredActivity(): ActivityId {
    const value = window.localStorage.getItem(STORAGE_KEYS.activeActivity);

    switch (value) {
        case "explorer":
        case "search":
        case "source-control":
        case "run":
        case "setup":
        case "settings":
            return value;
        default:
            return "explorer";
    }
}

function readStoredBoolean(key: string, fallback: boolean): boolean {
    const value = window.localStorage.getItem(key);

    if (value === "true") {
        return true;
    }

    if (value === "false") {
        return false;
    }

    return fallback;
}

function readStoredNumber(
    key: string,
    fallback: number,
    minimum: number,
    maximum: number,
): number {
    const value = Number(window.localStorage.getItem(key));

    if (!Number.isFinite(value) || value <= 0) {
        return fallback;
    }

    return clamp(value, minimum, maximum);
}

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    return String(error);
}

export function AppLayout() {
    const [activeActivity, setActiveActivity] =
        useState<ActivityId>(readStoredActivity);
    const [sidebarVisible, setSidebarVisible] = useState<boolean>(() =>
        readStoredBoolean(STORAGE_KEYS.sidebarVisible, true),
    );
    const [sidebarWidth, setSidebarWidth] = useState<number>(() =>
        readStoredNumber(
            STORAGE_KEYS.sidebarWidth,
            DEFAULT_SIDEBAR_WIDTH,
            MIN_SIDEBAR_WIDTH,
            MAX_SIDEBAR_WIDTH,
        ),
    );
    const [panelVisible, setPanelVisible] = useState<boolean>(() =>
        readStoredBoolean(STORAGE_KEYS.panelVisible, true),
    );
    const [panelHeight, setPanelHeight] = useState<number>(() =>
        readStoredNumber(
            STORAGE_KEYS.panelHeight,
            DEFAULT_PANEL_HEIGHT,
            MIN_PANEL_HEIGHT,
            600,
        ),
    );
    const [activePanelTab, setActivePanelTab] =
        useState<PanelTabId>("terminal");
    const [fileTree, setFileTree] = useState<FileEntry[]>([]);
    const [cursorPositions, setCursorPositions] = useState<
        Record<string, CursorPosition>
    >({});
    const [fileError, setFileError] = useState<string | null>(null);
    const [isFileOperationRunning, setIsFileOperationRunning] =
        useState(false);

    const editorTabs = useEditorTabs();

    useEffect(() => {
        window.localStorage.setItem(
            STORAGE_KEYS.activeActivity,
            activeActivity,
        );
        window.localStorage.setItem(
            STORAGE_KEYS.sidebarVisible,
            String(sidebarVisible),
        );
        window.localStorage.setItem(
            STORAGE_KEYS.sidebarWidth,
            String(sidebarWidth),
        );
        window.localStorage.setItem(
            STORAGE_KEYS.panelVisible,
            String(panelVisible),
        );
        window.localStorage.setItem(
            STORAGE_KEYS.panelHeight,
            String(panelHeight),
        );
    }, [
        activeActivity,
        sidebarVisible,
        sidebarWidth,
        panelVisible,
        panelHeight,
    ]);

    useEffect(() => {
        let isCancelled = false;

        void fileTreeService.getTree().then((tree) => {
            if (!isCancelled) {
                setFileTree(tree);
            }
        });

        return () => {
            isCancelled = true;
        };
    }, []);

    const handleSelectActivity = (activity: ActivityId) => {
        if (activity === activeActivity) {
            setSidebarVisible((visible) => !visible);
            return;
        }

        setActiveActivity(activity);
        setSidebarVisible(true);
    };

    const handleOpenMockFile = async (entry: FileEntry) => {
        if (entry.type !== "file") {
            return;
        }

        const content = await fileTreeService.getFileContent(entry.path);

        editorTabs.openFile({
            path: entry.path,
            filePath: null,
            source: "mock",
            name: entry.name,
            content,
        });
    };

    const handleOpenFiles = async () => {
        setFileError(null);
        setIsFileOperationRunning(true);

        try {
            const result = await openTextFiles();

            for (const file of result.files) {
                editorTabs.openFile({
                    path: file.path,
                    filePath: file.path,
                    source: "disk",
                    name: file.name,
                    content: file.content,
                });
            }

            if (result.errorMessages.length > 0) {
                setFileError(result.errorMessages.join("\n"));
            }
        } catch (error) {
            setFileError(`Could not open file: ${getErrorMessage(error)}`);
        } finally {
            setIsFileOperationRunning(false);
        }
    };

    const handleSaveAs = async () => {
        const activeTab = editorTabs.activeTab;

        if (!activeTab) {
            return;
        }

        setFileError(null);
        setIsFileOperationRunning(true);

        try {
            const contentBeingSaved = activeTab.currentContent;
            const savedFile = await saveTextFileAs(
                contentBeingSaved,
                activeTab.name,
            );

            if (savedFile) {
                editorTabs.markSaved(activeTab.id, contentBeingSaved, savedFile);
            }
        } catch (error) {
            setFileError(`Could not save file: ${getErrorMessage(error)}`);
        } finally {
            setIsFileOperationRunning(false);
        }
    };

    const handleSave = async () => {
        const activeTab = editorTabs.activeTab;

        if (!activeTab) {
            return;
        }

        if (!activeTab.filePath) {
            await handleSaveAs();
            return;
        }

        setFileError(null);
        setIsFileOperationRunning(true);

        try {
            const contentBeingSaved = activeTab.currentContent;
            await saveTextFile(activeTab.filePath, contentBeingSaved);
            editorTabs.markSaved(activeTab.id, contentBeingSaved);
        } catch (error) {
            setFileError(`Could not save file: ${getErrorMessage(error)}`);
        } finally {
            setIsFileOperationRunning(false);
        }
    };

    const handleCursorChange = (
        tabId: string,
        position: CursorPosition,
    ) => {
        setCursorPositions((currentPositions) => ({
            ...currentPositions,
            [tabId]: position,
        }));
    };

    const handleSidebarResizeStart = (
        event: ReactPointerEvent<HTMLDivElement>,
    ) => {
        event.preventDefault();

        const startX = event.clientX;
        const startWidth = sidebarWidth;

        const handlePointerMove = (moveEvent: PointerEvent) => {
            setSidebarWidth(
                clamp(
                    startWidth + moveEvent.clientX - startX,
                    MIN_SIDEBAR_WIDTH,
                    MAX_SIDEBAR_WIDTH,
                ),
            );
        };

        const handlePointerUp = () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
        };

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
    };

    const handlePanelResizeStart = (
        event: ReactPointerEvent<HTMLDivElement>,
    ) => {
        event.preventDefault();

        const startY = event.clientY;
        const startHeight = panelHeight;
        const maximumHeight = Math.max(160, window.innerHeight * 0.65);

        const handlePointerMove = (moveEvent: PointerEvent) => {
            setPanelHeight(
                clamp(
                    startHeight + startY - moveEvent.clientY,
                    MIN_PANEL_HEIGHT,
                    maximumHeight,
                ),
            );
        };

        const handlePointerUp = () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
        };

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
    };

    return (
        <div className="relative grid h-full grid-rows-[40px_minmax(0,1fr)_24px] bg-ide-bg text-ide-text">
            <Toolbar
                canSave={editorTabs.activeTab?.isDirty ?? false}
                canSaveAs={editorTabs.activeTab !== null}
                isFileOperationRunning={isFileOperationRunning}
                onOpenFiles={() => {
                    void handleOpenFiles();
                }}
                onSave={() => {
                    void handleSave();
                }}
                onSaveAs={() => {
                    void handleSaveAs();
                }}
                onTogglePanel={() => setPanelVisible((visible) => !visible)}
                onToggleSidebar={() => setSidebarVisible((visible) => !visible)}
                panelVisible={panelVisible}
                sidebarVisible={sidebarVisible}
            />

            <div className="flex min-h-0">
                <ActivityBar
                    activeActivity={activeActivity}
                    onSelectActivity={handleSelectActivity}
                    sidebarVisible={sidebarVisible}
                />

                {sidebarVisible && (
                    <>
                        <Sidebar
                            activeFilePath={editorTabs.activeTab?.path ?? null}
                            activity={activeActivity}
                            fileTree={fileTree}
                            onOpenFile={(entry) => {
                                void handleOpenMockFile(entry);
                            }}
                            width={sidebarWidth}
                        />
                        <ResizeHandle
                            label="Drag to resize sidebar"
                            onPointerDown={handleSidebarResizeStart}
                            orientation="vertical"
                        />
                    </>
                )}

                <main className="flex min-w-0 flex-1 flex-col">
                    <EditorWorkspace
                        activeTab={editorTabs.activeTab}
                        onCloseTab={editorTabs.requestCloseTab}
                        onContentChange={editorTabs.updateContent}
                        onCursorChange={handleCursorChange}
                        onOpenFiles={() => {
                            void handleOpenFiles();
                        }}
                        onSelectTab={editorTabs.selectTab}
                        tabs={editorTabs.tabs}
                    />

                    {panelVisible && (
                        <>
                            <ResizeHandle
                                label="Drag to resize bottom panel"
                                onPointerDown={handlePanelResizeStart}
                                orientation="horizontal"
                            />
                            <BottomPanel
                                activeTab={activePanelTab}
                                height={panelHeight}
                                onClose={() => setPanelVisible(false)}
                                onTabChange={setActivePanelTab}
                            />
                        </>
                    )}
                </main>
            </div>

            <StatusBar
                activeFileName={editorTabs.activeTab?.name ?? null}
                cursorPosition={
                    editorTabs.activeTab
                        ? (cursorPositions[editorTabs.activeTab.id] ?? {
                            line: 1,
                            column: 1,
                        })
                        : null
                }
                isDirty={editorTabs.activeTab?.isDirty ?? false}
                languageLabel={editorTabs.activeTab?.languageLabel ?? null}
            />

            {fileError && (
                <div className="absolute right-4 top-12 z-[90] w-[min(420px,calc(100vw-2rem))] rounded-lg border border-ide-danger/60 bg-ide-sidebar p-3 shadow-2xl">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="font-medium text-ide-text">File operation failed</p>
                            <p className="mt-1 whitespace-pre-wrap text-ide-sm leading-5 text-ide-muted">
                                {fileError}
                            </p>
                        </div>
                        <button
                            aria-label="Dismiss file error"
                            className="rounded px-2 py-1 text-ide-muted transition-colors hover:bg-ide-hover hover:text-ide-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                            onClick={() => setFileError(null)}
                            type="button"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            <ConfirmDialog
                confirmLabel="Close without saving"
                message={
                    editorTabs.pendingCloseTab
                        ? `${editorTabs.pendingCloseTab.name} has unsaved changes. Closing it will discard those changes.`
                        : ""
                }
                onCancel={editorTabs.cancelCloseTab}
                onConfirm={editorTabs.confirmCloseTab}
                open={editorTabs.pendingCloseTab !== null}
                title="Unsaved changes"
            />
        </div>
    );
}
