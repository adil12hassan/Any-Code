import { useEffect, useRef } from "react";
import Editor, { type Monaco } from "@monaco-editor/react";
import { registerAssemblyLanguage } from "../../lib/assemblyLanguage";
import "../../lib/monacoWorkers";
import type { CursorPosition, EditorTab } from "../../types/editor";

interface CodeEditorProps {
    tab: EditorTab;
    onChange: (content: string) => void;
    onCursorChange: (position: CursorPosition) => void;
}

interface Disposable {
    dispose: () => void;
}

export function CodeEditor({
    tab,
    onChange,
    onCursorChange,
}: CodeEditorProps) {
    const cursorSubscriptionRef = useRef<Disposable | null>(null);

    useEffect(
        () => () => {
            cursorSubscriptionRef.current?.dispose();
        },
        [],
    );

    const handleBeforeMount = (monaco: Monaco) => {
        registerAssemblyLanguage(monaco);

        monaco.editor.defineTheme("any-code-dark", {
            base: "vs-dark",
            inherit: true,
            rules: [],
            colors: {
                "editor.background": "#1e1e1e",
                "editor.foreground": "#cccccc",
                "editorLineNumber.foreground": "#858585",
                "editorLineNumber.activeForeground": "#cccccc",
                "editorCursor.foreground": "#aeafad",
                "editor.selectionBackground": "#264f78",
                "editor.inactiveSelectionBackground": "#3a3d41",
                "editor.lineHighlightBackground": "#2a2d2e",
                "editorIndentGuide.background1": "#404040",
                "editorIndentGuide.activeBackground1": "#707070",
                "editorWidget.background": "#252526",
                "editorWidget.border": "#303030",
                "editorSuggestWidget.background": "#252526",
                "editorSuggestWidget.border": "#303030",
                "editorSuggestWidget.selectedBackground": "#04395e",
                "minimap.background": "#1e1e1e",
            },
        });
    };

    return (
        <div className="min-h-0 flex-1">
            <Editor
                beforeMount={handleBeforeMount}
                height="100%"
                keepCurrentModel
                language={tab.languageId}
                loading={
                    <div className="grid h-full place-items-center bg-ide-editor text-ide-sm text-ide-muted">
                        Loading editor…
                    </div>
                }
                onChange={(value) => onChange(value ?? "")}
                onMount={(editor) => {
                    cursorSubscriptionRef.current?.dispose();
                    cursorSubscriptionRef.current =
                        editor.onDidChangeCursorPosition((event) => {
                            onCursorChange({
                                line: event.position.lineNumber,
                                column: event.position.column,
                            });
                        });
                }}
                options={{
                    automaticLayout: true,
                    bracketPairColorization: { enabled: true },
                    cursorBlinking: "blink",
                    fontFamily:
                        '"Cascadia Code", "JetBrains Mono", Consolas, "Courier New", monospace',
                    fontSize: 13,
                    guides: {
                        bracketPairs: true,
                        indentation: true,
                    },
                    insertSpaces: true,
                    lineHeight: 20,
                    minimap: { enabled: true },
                    padding: { top: 12, bottom: 12 },
                    renderWhitespace: "selection",
                    scrollBeyondLastLine: false,
                    smoothScrolling: false,
                    tabSize: 2,
                    wordWrap: "off",
                }}
                path={tab.path}
                theme="any-code-dark"
                value={tab.currentContent}
                width="100%"
            />
        </div>
    );
}