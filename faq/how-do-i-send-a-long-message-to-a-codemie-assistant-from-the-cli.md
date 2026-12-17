# How do I send a long message to a CodeMie assistant from the CLI?

Use `--message-file` to read the message text from a file, or pass `-` as the message to read it from stdin:

```bash
codemie assistants chat "<assistant-id>" --message-file ./message.txt
cat ./message.txt | codemie assistants chat "<assistant-id>" -
```

Both forms require the assistant ID. For `-`, stdin must not be a terminal: the text has to be piped in, otherwise the command exits with an error instead of waiting for input. This is recommended for messages longer than about 800 characters and for multi-line or generated text. The message is limited to 1 MiB and must be UTF-8 text, with or without a byte order mark (BOM). Other encodings, such as UTF-16 or Latin-1, are rejected.

## Sources

- [Access CodeMie Assistants from CLI](https://docs.codemie.ai/user-guide/codemie-cli/assistants-integration)
