export interface EditorTab {
    id: string;
    path: string;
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