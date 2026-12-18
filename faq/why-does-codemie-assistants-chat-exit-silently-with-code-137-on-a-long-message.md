# Why does `codemie assistants chat` exit silently with code 137 on a long message?

On some machines, endpoint security software terminates a process launched with a single command-line argument of about 960 characters or more. The process is stopped before any CLI code runs, so the command ends with exit code `137` or an empty reply and no error message.

The workaround is to keep the message off the command line: pass it with `--message-file <path>`, or pipe it in and use `-` as the message. The file or piped text must be UTF-8, with or without a byte order mark (BOM); other encodings are rejected.

## Sources

- [Access CodeMie Assistants from CLI](https://docs.codemie.ai/user-guide/codemie-cli/assistants-integration)
