import type { ActivityId } from "../../types/layout";
import { Icon, type IconName } from "../common/icons";

interface ActivityDefinition {
    id: ActivityId;
    label: string;
    icon: IconName;
}

interface ActivityBarProps {
    activeActivity: ActivityId;
    sidebarVisible: boolean;
    onSelectActivity: (activity: ActivityId) => void;
}

const primaryActivities: ActivityDefinition[] = [
    { id: "explorer", label: "Explorer", icon: "explorer" },
    { id: "search", label: "Search", icon: "search" },
    {
        id: "source-control",
        label: "Source Control",
        icon: "source-control",
    },
    { id: "run", label: "Run", icon: "run" },
    { id: "setup", label: "Setup", icon: "setup" },
];

const settingsActivity: ActivityDefinition = {
    id: "settings",
    label: "Settings",
    icon: "settings",
};

export function ActivityBar({
    activeActivity,
    sidebarVisible,
    onSelectActivity,
}: ActivityBarProps) {
    const renderActivity = (activity: ActivityDefinition) => {
        const isActive = activity.id === activeActivity;

        return (
            <button
                aria-label={activity.label}
                aria-pressed={isActive && sidebarVisible}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ide-accent ${isActive
                        ? "text-white"
                        : "text-ide-muted hover:bg-ide-hover hover:text-ide-text"
                    }`}
                key={activity.id}
                onClick={() => onSelectActivity(activity.id)}
                type="button"
            >
                {isActive && (
                    <span className="absolute -left-1 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-ide-accent" />
                )}
                <Icon className="h-6 w-6" name={activity.icon} />
                <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded border border-ide-border bg-ide-sidebar px-2 py-1 text-ide-xs text-ide-text shadow-lg group-hover:block group-focus-visible:block">
                    {activity.label}
                </span>
            </button>
        );
    };

    return (
        <nav
            aria-label="Primary"
            className="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-ide-border bg-ide-activity py-2"
        >
            {primaryActivities.map(renderActivity)}
            <div className="flex-1" />
            {renderActivity(settingsActivity)}
        </nav>
    );
}