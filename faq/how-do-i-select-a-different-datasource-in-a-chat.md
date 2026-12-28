# How do I select a different datasource in a chat?

The datasource selection is available in two synchronized places. The **Datasources** button on the chat input toolbar sits right after the **Skills** button. The **Datasource Context** control in the chat Configuration panel shows the placeholder **Select Datasource Context**. A change in one place updates the other immediately.

The dropdown lists every datasource the user has access to across all projects. It supports search and multiselect, and selected datasources appear at the top of the list. For each request, the selected datasources replace the datasources configured on the assistant. The selection is kept for the chat in the browser.

When no custom datasource is selected, a `Default: <datasource-name>` badge is displayed. Clearing the selection reverts the control to the assistant's default datasources.

## Sources

- [Chat Input Settings](https://docs.codemie.ai/user-guide/assistants/chat-input-settings#datasource-context)
