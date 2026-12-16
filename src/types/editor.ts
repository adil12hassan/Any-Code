export type EditorTabSource = "mock" | "disk";

export interface EditorTab {
    id: string;
    path: string;
    filePath: string | null;
    source: EditorTabSource;
    name: string;
    languageId: string;
    languageLabel: string;
    originalContent: string;
    currentContent: string;
    isDirty: boolean;
}

export interface CursorPosition {
    line: number;
    column: number;
}