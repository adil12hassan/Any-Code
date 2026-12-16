import type { CursorPosition, EditorTab } from "../../types/editor";
import { CodeEditor } from "../editor/CodeEditor";
import { EditorTabs } from "../editor/EditorTabs";
import { WelcomeScreen } from "../editor/WelcomeScreen";

interface EditorWorkspaceProps {
    tabs: EditorTab[];
    activeTab: EditorTab | null;
    onOpenFiles: () => void;
    onSelectTab: (tabId: string) => void;
    onCloseTab: (tabId: string) => void;
    onContentChange: (tabId: string, content: string) => void;
    onCursorChange: (tabId: string, position: CursorPosition) => void;
}

export function EditorWorkspace({
    tabs,
    activeTab,
    onOpenFiles,
    onSelectTab,
    onCloseTab,
    onContentChange,
    onCursorChange,
}: EditorWorkspaceProps) {
    return (
        <section className="flex min-h-0 flex-1 flex-col bg-ide-editor">
            {tabs.length > 0 && (
                <EditorTabs
                    activeTabId={activeTab?.id ?? null}
                    onCloseTab={onCloseTab}
                    onSelectTab={onSelectTab}
                    tabs={tabs}
                />
            )}

            {activeTab ? (
                <CodeEditor
                    onChange={(content) => onContentChange(activeTab.id, content)}
                    onCursorChange={(position) =>
                        onCursorChange(activeTab.id, position)
                    }
                    tab={activeTab}
                />
            ) : (
                <WelcomeScreen onOpenFiles={onOpenFiles} />
            )}
        </section>
    );
}