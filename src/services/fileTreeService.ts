import type { FileEntry } from "../types/files";

export interface FileTreeService {
    getTree(): Promise<FileEntry[]>;
    getFileContent(path: string): Promise<string>;
}

const mockFileTree: FileEntry[] = [
    {
        id: "any-code",
        name: "any-code",
        path: "any-code",
        type: "folder",
        children: [
            {
                id: "any-code/src",
                name: "src",
                path: "any-code/src",
                type: "folder",
                children: [
                    {
                        id: "any-code/src/components",
                        name: "components",
                        path: "any-code/src/components",
                        type: "folder",
                        children: [
                            {
                                id: "any-code/src/components/Welcome.tsx",
                                name: "Welcome.tsx",
                                path: "any-code/src/components/Welcome.tsx",
                                type: "file",
                            },
                        ],
                    },
                    {
                        id: "any-code/src/App.tsx",
                        name: "App.tsx",
                        path: "any-code/src/App.tsx",
                        type: "file",
                    },
                    {
                        id: "any-code/src/main.tsx",
                        name: "main.tsx",
                        path: "any-code/src/main.tsx",
                        type: "file",
                    },
                    {
                        id: "any-code/src/styles.css",
                        name: "styles.css",
                        path: "any-code/src/styles.css",
                        type: "file",
                    },
                ],
            },
            {
                id: "any-code/scripts",
                name: "scripts",
                path: "any-code/scripts",
                type: "folder",
                children: [
                    {
                        id: "any-code/scripts/hello.py",
                        name: "hello.py",
                        path: "any-code/scripts/hello.py",
                        type: "file",
                    },
                ],
            },
            {
                id: "any-code/asm",
                name: "asm",
                path: "any-code/asm",
                type: "folder",
                children: [
                    {
                        id: "any-code/asm/main.asm",
                        name: "main.asm",
                        path: "any-code/asm/main.asm",
                        type: "file",
                    },
                ],
            },
            {
                id: "any-code/Dockerfile",
                name: "Dockerfile",
                path: "any-code/Dockerfile",
                type: "file",
            },
            {
                id: "any-code/package.json",
                name: "package.json",
                path: "any-code/package.json",
                type: "file",
            },
            {
                id: "any-code/README.md",
                name: "README.md",
                path: "any-code/README.md",
                type: "file",
            },
        ],
    },
];

const mockFileContents: Record<string, string> = {
    "any-code/src/App.tsx": `export default function App() {
  return (
    <main>
      <h1>Any-Code</h1>
      <p>Your lightweight desktop development environment.</p>
    </main>
  );
}
`,
    "any-code/src/main.tsx": `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`,
    "any-code/src/components/Welcome.tsx": `interface WelcomeProps {
  name: string;
}

export function Welcome({ name }: WelcomeProps) {
  return <p>Welcome to Any-Code, {name}.</p>;
}
`,
    "any-code/src/styles.css": `:root {
  color-scheme: dark;
  background: #181818;
  color: #cccccc;
}

body {
  margin: 0;
  font-family: "Segoe UI", sans-serif;
}
`,
    "any-code/scripts/hello.py": `def main() -> None:
    print("Hello from Any-Code")


if __name__ == "__main__":
    main()
`,
    "any-code/asm/main.asm": `section .data
    message db "Hello from Any-Code", 10
    length equ $ - message

section .text
    global _start

_start:
    mov rax, 1
    mov rdi, 1
    lea rsi, [rel message]
    mov rdx, length
    syscall

    mov rax, 60
    xor rdi, rdi
    syscall
`,
    "any-code/Dockerfile": `FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

CMD ["npm", "run", "preview"]
`,
    "any-code/package.json": `{
  "name": "any-code",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "tauri": "tauri"
  }
}
`,
    "any-code/README.md": `# Any-Code
Your lightweight desktop development environment.
This is mock explorer content used during Phase 2 development.
`,
};

export const fileTreeService: FileTreeService = {
    async getTree(): Promise<FileEntry[]> {
        return structuredClone(mockFileTree);
    },

    async getFileContent(path: string): Promise<string> {
        return mockFileContents[path] ?? "";
    },
};