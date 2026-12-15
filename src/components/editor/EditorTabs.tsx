import type { EditorTab } from "../../types/editor";
import { Icon } from "../common/icons";

interface EditorTabsProps {
    tabs: EditorTab[];
    activeTabId: string | null;
    onSelectTab: (tabId: string) => void;
    onCloseTab: (tabId: string) => void;
}

export function EditorTabs({
    tabs,
    activeTabId,
    onSelectTab,
    onCloseTab,
}: EditorTabsProps) {
    return (
        <div className="flex h-9 shrink-0 items-end overflow-x-auto border-b border-ide-border bg-ide-toolbar px-2">
            {tabs.map((tab) => {
                const isActive = tab.id === activeTabId;

                return (
                    <div
                        className={`group flex h-9 shrink-0 items-center gap-2 border-x border-t px-3 text-ide-sm ${isActive
                                ? "border-ide-border bg-ide-editor text-ide-text"
                                : "border-transparent bg-transparent text-ide-muted hover:bg-ide-hover hover:text-ide-text"
                            }`}
                        key={tab.id}
                        title={tab.path}
                    >
                        <button
                            className="max-w-40 truncate focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                            onClick={() => onSelectTab(tab.id)}
                            type="button"
                        >
                            {tab.name}
                        </button>

                        <button
                            aria-label={`Close ${tab.name}`}
                            className="relative grid h-5 w-5 shrink-0 place-items-center rounded transition-colors hover:bg-ide-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent"
                            onClick={() => onCloseTab(tab.id)}
                            type="button"
                        >
                            {tab.isDirty ? (
                                <>
                                    <span className="h-2 w-2 rounded-full bg-ide-text group-hover:hidden" />
                                    <Icon
                                        className="hidden h-3.5 w-3.5 group-hover:block"
                                        name="close"
                                    />
                                </>
                            ) : (
                                <Icon className="h-3.5 w-3.5" name="close" />
                            )}
                        </button>
                    </div>
                );
            })}
        </div>
    );
}