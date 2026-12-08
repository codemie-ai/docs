# What happens to the datasource selection when a second assistant is tagged?

Tagging a second assistant in a chat clears the datasource selection in both places, the **Datasources** button on the chat input toolbar and the **Datasource Context** control in the Configuration panel. The user is notified that the selection was reset. The reset takes place when the assistant is tagged, before any message is sent. While more than one assistant is tagged, the **Datasources** button and the **Datasource Context** control are hidden in both places, and each tagged assistant uses its own default datasources. If the second tagged assistant is removed before a message is sent, both controls reappear. Once a message is sent with a second assistant tagged, the controls remain hidden for the rest of that conversation.

## Sources

- [Chat Input Settings](https://docs.codemie.ai/user-guide/assistants/chat-input-settings#multi-assistant-chats)
