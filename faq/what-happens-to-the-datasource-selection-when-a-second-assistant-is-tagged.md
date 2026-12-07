# What happens to the datasource selection when a second assistant is tagged?

Tagging a second assistant in a chat clears the datasource selection in both places, the chat input toolbar and the Configuration section. The user is notified that the selection was reset. The reset takes place when the assistant is tagged, before any message is sent. While more than one assistant is tagged, the **Datasource Context** control is hidden in both places, and each tagged assistant uses its own default datasources.

## Sources

- [Chat Input Settings](https://docs.codemie.ai/user-guide/assistants/chat-input-settings#multi-assistant-chats)
