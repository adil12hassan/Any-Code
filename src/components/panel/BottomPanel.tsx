import type { PanelTabId } from "../../types/layout";
import { Icon, type IconName } from "../common/icons";
import { IconButton } from "../common/IconButton";

interface PanelTabDefinition {
    id: PanelTabId;
    label: string;
    icon: IconName;
    emptyTitle: string;
    emptyDescription: string;
}

interface BottomPanelProps {
    height: number;
    activeTab: PanelTabId;
    onTabChange: (tab: PanelTabId) => void;
    onClose: () => void;
}

const panelTabs: PanelTabDefinition[] = [
    {
        id: "terminal",
        label: "Terminal",
        icon: "terminal",
        emptyTitle: "Terminal mock arrives in Phase 3",
        emptyDescription:
            "It will simulate commands without executing operating-system processes.",
    },
    {
        id: "problems",
        label: "Problems",
        icon: "problems",
        emptyTitle: "No problems to display",
        emptyDescription:
            "Mock diagnostics and navigation arrive in Phase 3.",
    },
    {
        id: "output",
        label: "Output",
        icon: "output",
        emptyTitle: "No output yet",
        emptyDescription:
            "Application, build, run, and setup messages will appear here in Phase 3.",
    },
];

export function BottomPanel({
    height,
    activeTab,
    onTabChange,
    onClose,
}: BottomPanelProps) {
    const activeDefinition =
        panelTabs.find((tab) => tab.id === activeTab) ?? panelTabs[0];

    return (
        <section
            className="flex shrink-0 flex-col border-t border-ide-border bg-ide-panel"
            style={{ height }}
        >
            <div className="flex h-9 shrink-0 items-center justify-between border-b border-ide-border px-2">
                <div className="flex h-full items-center gap-1" role="tablist">
                    {panelTabs.map((tab) => {
                        const isActive = tab.id === activeTab;

                        return (
                            <button
                                aria-selected={isActive}
                                className={`flex h-full items-center gap-1.5 border-b-2 px-2 text-ide-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent ${isActive
                                        ? "border-ide-accent text-ide-text"
                                        : "border-transparent text-ide-muted hover:text-ide-text"
                                    }`}
                                key={tab.id}
                                onClick={() => onTabChange(tab.id)}
                                role="tab"
                                type="button"
                            >
                                <Icon className="h-4 w-4" name={tab.icon} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                <IconButton label="Close bottom panel" onClick={onClose}>
                    <Icon className="h-4 w-4" name="close" />
                </IconButton>
            </div>

            <div className="grid min-h-0 flex-1 place-items-center overflow-auto p-4 text-center">
                <div>
                    <Icon
                        className="mx-auto h-6 w-6 text-ide-muted"
                        name={activeDefinition.icon}
                    />
                    <p className="mt-2 font-medium text-ide-text">
                        {activeDefinition.emptyTitle}
                    </p>
                    <p className="mt-1 max-w-md text-ide-sm text-ide-muted">
                        {activeDefinition.emptyDescription}
                    </p>
                </div>
            </div>
        </section>
    );
}