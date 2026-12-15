import { useState } from "react";
import { getLanguageForFile } from "../lib/languages";
import type { EditorTab } from "../types/editor";

interface OpenFileOptions {
    path: string;
    name: string;
    content: string;
}

export function useEditorTabs() {
    const [tabs, setTabs] = useState<EditorTab[]>([]);
    const [activeTabId, setActiveTabId] = useState<string | null>(null);
    const [pendingCloseTab, setPendingCloseTab] =
        useState<EditorTab | null>(null);

    const activeTab =
        tabs.find((tab) => tab.id === activeTabId) ?? null;

    const openFile = ({ path, name, content }: OpenFileOptions) => {
        const existingTab = tabs.find((tab) => tab.path === path);

        if (existingTab) {
            setActiveTabId(existingTab.id);
            return;
        }

        const language = getLanguageForFile(path);
        const tab: EditorTab = {
            id: path,
            path,
            name,
            languageId: language.id,
            languageLabel: language.label,
            originalContent: content,
            currentContent: content,
            isDirty: false,
        };

        setTabs((currentTabs) => [...currentTabs, tab]);
        setActiveTabId(tab.id);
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

    const closeTab = (tabId: string) => {
        setTabs((currentTabs) => {
            const closingIndex = currentTabs.findIndex(
                (tab) => tab.id === tabId,
            );
            const remainingTabs = currentTabs.filter(
                (tab) => tab.id !== tabId,
            );

            if (activeTabId === tabId) {
                const nextTab =
                    remainingTabs[
                    Math.min(closingIndex, remainingTabs.length - 1)
                    ] ?? null;
                setActiveTabId(nextTab?.id ?? null);
            }

            return remainingTabs;
        });
    };

    const requestCloseTab = (tabId: string) => {
        const tab = tabs.find((item) => item.id === tabId);

        if (!tab) {
            return;
        }

        if (tab.isDirty) {
            setPendingCloseTab(tab);
            return;
        }

        closeTab(tabId);
    };

    const confirmCloseTab = () => {
        if (pendingCloseTab) {
            closeTab(pendingCloseTab.id);
            setPendingCloseTab(null);
        }
    };

    const cancelCloseTab = () => {
        setPendingCloseTab(null);
    };

    return {
        activeTab,
        cancelCloseTab,
        confirmCloseTab,
        openFile,
        pendingCloseTab,
        requestCloseTab,
        selectTab,
        tabs,
        updateContent,
    };
}
