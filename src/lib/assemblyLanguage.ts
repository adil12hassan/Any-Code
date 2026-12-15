import type { Monaco } from "@monaco-editor/react";

const assemblyInstructions = [
    "mov", "movzx", "movsx", "lea", "push", "pop", "call", "ret",
    "jmp", "je", "jne", "jz", "jnz", "jg", "jge", "jl", "jle",
    "ja", "jae", "jb", "jbe", "cmp", "test", "add", "sub", "imul",
    "mul", "idiv", "div", "inc", "dec", "neg", "and", "or", "xor",
    "not", "shl", "shr", "sar", "rol", "ror", "nop", "hlt", "int",
    "syscall", "loop", "enter", "leave", "xchg", "cmove", "cmovne",
    "sete", "setne", "setg", "setl", "cld", "std", "clc", "stc",
];

const assemblyRegisters = [
    "rax", "rbx", "rcx", "rdx", "rsi", "rdi", "rbp", "rsp",
    "r8", "r9", "r10", "r11", "r12", "r13", "r14", "r15",
    "eax", "ebx", "ecx", "edx", "esi", "edi", "ebp", "esp",
    "ax", "bx", "cx", "dx", "si", "di", "bp", "sp",
    "al", "ah", "bl", "bh", "cl", "ch", "dl", "dh",
    "sil", "dil", "bpl", "spl", "rip", "eip", "ip",
    "cs", "ds", "es", "fs", "gs", "ss",
];

const assemblyDirectives = [
    "section", "global", "extern", "bits", "default", "align",
    "db", "dw", "dd", "dq", "resb", "resw", "resd", "resq",
    "equ", "times", "org", "cpu", "%include", "%define", "%macro",
    "%endmacro", ".text", ".data", ".bss", ".globl", ".global",
    ".section", ".align", ".byte", ".word", ".long", ".quad",
];

export function registerAssemblyLanguage(monaco: Monaco): void {
    const alreadyRegistered = monaco.languages
        .getLanguages()
        .some((language: { id: string }) => language.id === "assembly-x86");

    if (alreadyRegistered) {
        return;
    }

    monaco.languages.register({
        id: "assembly-x86",
        aliases: ["x86 Assembly", "Assembly", "asm"],
        extensions: [".asm", ".s", ".S", ".inc"],
        mimetypes: ["text/x-asm"],
    });

    monaco.languages.setLanguageConfiguration("assembly-x86", {
        comments: {
            lineComment: ";",
        },
        brackets: [
            ["[", "]"],
            ["(", ")"],
            ["{", "}"],
        ],
        autoClosingPairs: [
            { open: "[", close: "]" },
            { open: "(", close: ")" },
            { open: "{", close: "}" },
            { open: '"', close: '"' },
            { open: "'", close: "'" },
        ],
    });

    monaco.languages.setMonarchTokensProvider("assembly-x86", {
        defaultToken: "",
        ignoreCase: true,
        keywords: assemblyInstructions,
        registers: assemblyRegisters,
        directives: assemblyDirectives,
        tokenizer: {
            root: [
                [/;.*$/, "comment"],
                [/\/\/.*$/, "comment"],
                [/"(?:\\.|[^"\\])*"/, "string"],
                [/'(?:\\.|[^'\\])*'/, "string"],
                [/\b(?:0x[0-9a-f]+|[0-9][0-9a-f]*h|\d+[bhdq]?)\b/, "number"],
                [/[a-z_.$][\w.$]*:/, "type.identifier"],
                [/%[a-z_][\w]*/, "keyword.directive"],
                [/\.[a-z_][\w]*/, "keyword.directive"],
                [
                    /[a-z_][\w]*/,
                    {
                        cases: {
                            "@keywords": "keyword",
                            "@registers": "variable.predefined",
                            "@directives": "keyword.directive",
                            "@default": "identifier",
                        },
                    },
                ],
                [/[[\](){}]/, "@brackets"],
                [/[+\-*/%=<>!&|^~?:,]/, "operator"],
            ],
        },
    });
}