import { useMemo, useState } from "react";
import { getLanguageForFile } from "../lib/languages";
import type { EditorTab, EditorTabSource } from "../types/editor";

interface OpenFileInput {
    path: string;
    filePath?: string | null;
    source?: EditorTabSource;
    name: string;
    content: string;
}

interface SavedFileResult {
    path: string;
    name: string;
}

export function useEditorTabs() {
    const [tabs, setTabs] = useState<EditorTab[]>([]);
    const [activeTabId, setActiveTabId] = useState<string | null>(null);
    const [pendingCloseTabId, setPendingCloseTabId] = useState<string | null>(
        null,
    );

    const activeTab = useMemo(
        () => tabs.find((tab) => tab.id === activeTabId) ?? null,
        [activeTabId, tabs],
    );

    const pendingCloseTab = useMemo(
        () => tabs.find((tab) => tab.id === pendingCloseTabId) ?? null,
        [pendingCloseTabId, tabs],
    );

    const openFile = ({
        path,
        filePath = null,
        source = "mock",
        name,
        content,
    }: OpenFileInput) => {
        setTabs((currentTabs) => {
            if (currentTabs.some((tab) => tab.id === path)) {
                return currentTabs;
            }

            const language = getLanguageForFile(name);

            return [
                ...currentTabs,
                {
                    id: path,
                    path,
                    filePath,
                    source,
                    name,
                    languageId: language.id,
                    languageLabel: language.label,
                    originalContent: content,
                    currentContent: content,
                    isDirty: false,
                },
            ];
        });

        setActiveTabId(path);
    };

    const selectTab = (tabId: string) => {
        setActiveTabId(tabId);
    };

    const updateContent = (tabId: string, content: string) => {
        setTabs((currentTabs) =>
            currentTabs.map((tab) =>
                tab.id === tabId
                    ? {
                        ...tab,
                        currentContent: content,
                        isDirty: content !== tab.originalContent,
                    }
                    : tab,
            ),
        );
    };

    const markSaved = (
        tabId: string,
        savedContent: string,
        savedFile?: SavedFileResult,
    ) => {
        setTabs((currentTabs) =>
            currentTabs.map((tab) => {
                if (tab.id !== tabId) {
                    return tab;
                }

                if (!savedFile) {
                    return {
                        ...tab,
                        originalContent: savedContent,
                        isDirty: tab.currentContent !== savedContent,
                    };
                }

                const language = getLanguageForFile(savedFile.name);

                return {
                    ...tab,
                    id: savedFile.path,
                    path: savedFile.path,
                    filePath: savedFile.path,
                    source: "disk",
                    name: savedFile.name,
                    languageId: language.id,
                    languageLabel: language.label,
                    originalContent: savedContent,
                    isDirty: tab.currentContent !== savedContent,
                };
            }),
        );

        if (savedFile && activeTabId === tabId) {
            setActiveTabId(savedFile.path);
        }
    };

    const closeTabImmediately = (tabId: string) => {
        const closingIndex = tabs.findIndex((tab) => tab.id === tabId);
        const remainingTabs = tabs.filter((tab) => tab.id !== tabId);

        setTabs(remainingTabs);

        if (activeTabId === tabId) {
            const nextTab =
                remainingTabs[closingIndex] ?? remainingTabs[closingIndex - 1];
            setActiveTabId(nextTab?.id ?? null);
        }
    };

    const requestCloseTab = (tabId: string) => {
        const tab = tabs.find((candidate) => candidate.id === tabId);

        if (!tab) {
            return;
        }

        if (tab.isDirty) {
            setPendingCloseTabId(tabId);
            return;
        }

        closeTabImmediately(tabId);
    };

    const confirmCloseTab = () => {
        if (!pendingCloseTabId) {
            return;
        }

        closeTabImmediately(pendingCloseTabId);
        setPendingCloseTabId(null);
    };

    const cancelCloseTab = () => {
        setPendingCloseTabId(null);
    };

    return {
        tabs,
        activeTab,
        pendingCloseTab,
        openFile,
        selectTab,
        updateContent,
        markSaved,
        requestCloseTab,
        confirmCloseTab,
        cancelCloseTab,
    };
}
