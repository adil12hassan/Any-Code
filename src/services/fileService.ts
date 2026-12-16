import { isTauri } from "@tauri-apps/api/core";
import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, stat, writeTextFile } from "@tauri-apps/plugin-fs";

const MAX_TEXT_FILE_SIZE_BYTES = 5 * 1024 * 1024;

const textFileFilters = [
    {
        name: "Code and text files",
        extensions: [
            "txt", "md", "markdown", "json", "jsonc", "js", "mjs", "cjs",
            "jsx", "ts", "tsx", "html", "htm", "css", "scss", "php", "py",
            "c", "h", "cpp", "cc", "cxx", "hpp", "rs", "go", "java", "cs",
            "rb", "sql", "yml", "yaml", "xml", "svg", "sh", "bash", "zsh",
            "ps1", "asm", "s", "inc", "env", "toml", "ini", "cfg",
        ],
    },
    {
        name: "All files",
        extensions: ["*"],
    },
];

export interface OpenedTextFile {
    path: string;
    name: string;
    content: string;
}

export interface OpenTextFilesResult {
    files: OpenedTextFile[];
    errorMessages: string[];
}

export interface SavedTextFile {
    path: string;
    name: string;
}

function ensureDesktopApp(): void {
    if (!isTauri()) {
        throw new Error(
            "Open and Save are available only in the Any-Code desktop app.",
        );
    }
}

function getFileName(path: string): string {
    const normalizedPath = path.replace(/\\/g, "/");
    const segments = normalizedPath.split("/");
    return segments[segments.length - 1] ?? path;
}

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    return String(error);
}

export async function openTextFiles(): Promise<OpenTextFilesResult> {
    ensureDesktopApp();

    const selectedPaths = await open({
        multiple: true,
        directory: false,
        filters: textFileFilters,
        title: "Open files in Any-Code",
    });

    if (!selectedPaths) {
        return { files: [], errorMessages: [] };
    }

    const paths = Array.isArray(selectedPaths)
        ? selectedPaths
        : [selectedPaths];

    const files: OpenedTextFile[] = [];
    const errorMessages: string[] = [];

    for (const path of paths) {
        try {
            const metadata = await stat(path);

            if (!metadata.isFile) {
                throw new Error("The selected item is not a file.");
            }

            if (metadata.size > MAX_TEXT_FILE_SIZE_BYTES) {
                throw new Error("The file is larger than the 5 MB text-file limit.");
            }

            const content = await readTextFile(path);

            if (content.includes("\0")) {
                throw new Error("The file appears to be binary and cannot be opened as text.");
            }

            files.push({
                path,
                name: getFileName(path),
                content,
            });
        } catch (error) {
            errorMessages.push(
                `${getFileName(path)}: ${getErrorMessage(error)}`,
            );
        }
    }

    return { files, errorMessages };
}

export async function saveTextFile(
    path: string,
    content: string,
): Promise<void> {
    ensureDesktopApp();
    await writeTextFile(path, content);
}

export async function saveTextFileAs(
    content: string,
    defaultName: string,
): Promise<SavedTextFile | null> {
    ensureDesktopApp();

    const path = await save({
        defaultPath: defaultName,
        filters: textFileFilters,
        title: "Save file",
    });

    if (!path) {
        return null;
    }

    await writeTextFile(path, content);

    return {
        path,
        name: getFileName(path),
    };
}
