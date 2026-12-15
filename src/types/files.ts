export interface FileEntry {
    id: string;
    name: string;
    path: string;
    type: "file" | "folder";
    children?: FileEntry[];
}