export interface LanguageDefinition {
    id: string;
    label: string;
}

const languageByExtension: Record<string, LanguageDefinition> = {
    js: { id: "javascript", label: "JavaScript" },
    mjs: { id: "javascript", label: "JavaScript" },
    cjs: { id: "javascript", label: "JavaScript" },
    jsx: { id: "javascript", label: "JavaScript JSX" },
    ts: { id: "typescript", label: "TypeScript" },
    tsx: { id: "typescript", label: "TypeScript JSX" },
    html: { id: "html", label: "HTML" },
    htm: { id: "html", label: "HTML" },
    css: { id: "css", label: "CSS" },
    scss: { id: "scss", label: "SCSS" },
    json: { id: "json", label: "JSON" },
    jsonc: { id: "json", label: "JSON with Comments" },
    md: { id: "markdown", label: "Markdown" },
    markdown: { id: "markdown", label: "Markdown" },
    php: { id: "php", label: "PHP" },
    py: { id: "python", label: "Python" },
    c: { id: "c", label: "C" },
    h: { id: "c", label: "C Header" },
    cpp: { id: "cpp", label: "C++" },
    cc: { id: "cpp", label: "C++" },
    cxx: { id: "cpp", label: "C++" },
    hpp: { id: "cpp", label: "C++ Header" },
    rs: { id: "rust", label: "Rust" },
    go: { id: "go", label: "Go" },
    java: { id: "java", label: "Java" },
    cs: { id: "csharp", label: "C#" },
    rb: { id: "ruby", label: "Ruby" },
    sql: { id: "sql", label: "SQL" },
    yml: { id: "yaml", label: "YAML" },
    yaml: { id: "yaml", label: "YAML" },
    xml: { id: "xml", label: "XML" },
    svg: { id: "xml", label: "SVG" },
    sh: { id: "shell", label: "Shell Script" },
    bash: { id: "shell", label: "Shell Script" },
    zsh: { id: "shell", label: "Shell Script" },
    ps1: { id: "powershell", label: "PowerShell" },
    asm: { id: "assembly-x86", label: "x86 Assembly" },
    s: { id: "assembly-x86", label: "x86 Assembly" },
    inc: { id: "assembly-x86", label: "x86 Assembly" },
};

function getFileName(path: string): string {
    const normalizedPath = path.replace(/\\/g, "/");
    const segments = normalizedPath.split("/");
    return segments[segments.length - 1] ?? path;
}

export function getLanguageForFile(path: string): LanguageDefinition {
    const fileName = getFileName(path);
    const lowerFileName = fileName.toLowerCase();

    if (
        lowerFileName === "dockerfile" ||
        lowerFileName.startsWith("dockerfile.")
    ) {
        return { id: "dockerfile", label: "Dockerfile" };
    }

    if (
        lowerFileName === "docker-compose.yml" ||
        lowerFileName === "docker-compose.yaml"
    ) {
        return { id: "yaml", label: "Docker Compose" };
    }

    if (lowerFileName === ".env" || lowerFileName.startsWith(".env.")) {
        return { id: "plaintext", label: "Environment" };
    }

    if (lowerFileName === "makefile") {
        return { id: "plaintext", label: "Makefile" };
    }

    const extensionIndex = lowerFileName.lastIndexOf(".");

    if (extensionIndex < 0 || extensionIndex === lowerFileName.length - 1) {
        return { id: "plaintext", label: "Plain Text" };
    }

    const extension = lowerFileName.slice(extensionIndex + 1);
    return (
        languageByExtension[extension] ?? {
            id: "plaintext",
            label: "Plain Text",
        }
    );
}