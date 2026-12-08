---
id: chat-input-settings
title: Chat Input Settings
sidebar_label: Chat Input Settings
sidebar_position: 19
pagination_prev: user-guide/assistants/assistants-overview
pagination_next: user-guide/assistants/chat-notifications
---

# Chat Input Settings

The chat input toolbar provides controls for customizing assistant behavior per
conversation: **file attachments**, the **Tools Settings** panel, the **LLM model
selector**, the **Skills** button, and the **Datasource Context** control. Changes take effect
immediately and apply to all subsequent messages in the current chat.

![Tools Settings and LLM model selector in the chat input toolbar](./images/chat-tools-settings.png)

:::note
These controls are not available in workflow chats or on shared (read-only) pages. They
are also temporarily disabled while a response is being generated.
:::

## Tools Settings

Click the **sliders icon** in the chat input toolbar to open the Tools Settings panel. The
icon shows a numeric badge indicating how many tools are currently active. The tooltip
reads: _"Configure dynamic tools for this conversation"_.

The panel contains toggles for Web Search and Code Interpreter. Each toggle is only shown
if an administrator has enabled the corresponding feature for your environment. If both
features are disabled, the sliders icon is hidden entirely.

### Web Search

Enables real-time internet search during the conversation. When active, the assistant can
search Google Search, Tavily Search, and the web to include up-to-date information in its
responses.

| State   | Behavior                                                      |
| ------- | ------------------------------------------------------------- |
| **On**  | Assistant searches the web to supplement its answers          |
| **Off** | Assistant relies only on its training data and uploaded files |

Toggle Web Search **on** when you need current information, live data, or answers about
recent events. Toggle it **off** for deterministic responses based on the assistant's
knowledge.

### Code Interpreter

Activates a Python execution environment within the conversation. When enabled, the
assistant can write and run Python code to perform calculations, analyze data, and generate
visualizations.

| State   | Behavior                                                       |
| ------- | -------------------------------------------------------------- |
| **On**  | Assistant can execute Python code and return results           |
| **Off** | Assistant describes logic in text only, without executing code |

Toggle Code Interpreter **on** for data analysis, chart generation, or numerical
calculations.

:::tip
Your Tools Settings are saved per conversation. When you return to a chat, the same
toggle state is restored automatically.
:::

## LLM Model Selector

The **model selector** button sits next to the Tools Settings icon in the chat input
toolbar. It lets you override the default LLM model for the current conversation. The
tooltip reads: _"Select LLM model for this conversation"_.

The button shows **Default** when no model override is active, or a truncated model name
when one is selected.

Clicking it opens a searchable panel with the following options:

- **Assistant Default** — clears any override and uses the model configured when the
  assistant was created
- **Recommended** — the platform's recommended default model
- All available LLM models, searchable by name

The selected model applies to all subsequent messages in the current conversation until
you change it or select **Assistant Default** to revert.

:::note Auto-routing model entries
Some entries in the model list are routers rather than a single fixed model — for example,
one labeled with an `SY` prefix, or a LiteLLM router configured by your administrator.
Selecting one lets CodeMie route each call in the conversation to either a higher-quality or a
lower-cost model, depending on the request, instead of always using the same model.
:::

## File Attachments

The **paperclip icon** in the chat input toolbar lets you attach files to your message.
Uploaded files remain accessible throughout the conversation and can be referenced in
subsequent messages without re-uploading.

![Chat input toolbar without the file attachment icon when disabled](./images/chat-file-attachments-disabled.png)

:::note
The paperclip icon is only shown when file attachments are enabled for the assistant. If the
icon is not visible, the assistant's creator has disabled file uploads in the assistant
configuration. See [File Attachments](./create-assistant.md#file-attachments) in the
assistant configuration guide.
:::

See [Supported File Formats](./supported-file-formats-and-csv-handling-in-chat-assistant.md)
for the full list of supported formats, size limits, and CSV handling capabilities.

## Skills

The **Skills** button (lightning bolt icon, labelled **Skills**) lets you attach additional
skills to the current conversation without modifying the assistant's configuration. A badge
on the button shows how many skills are currently active.

See [Skills in Chat](../skills/skills-in-chat.md) for full details on selecting, managing,
and removing skills from a conversation.

## Datasource Context

The **Datasource Context** control sets the datasources the assistant searches for the
current conversation, in place of the datasources configured on the assistant. The control
is available in two synchronized places:

- **Chat input toolbar**: the **Datasources** button, right after the **Skills** button.
  It opens the same datasource selection as the Configuration panel.
- **Configuration panel**: the **Datasource Context** control in the chat Configuration
  panel. When no custom datasource is selected, it shows a `Default: <datasource-name>`
  badge.

A change or reset in one place updates the other immediately. When no datasources are
available to the user, the control is hidden in both places.

![Datasource Context selector in chat](./images/chat-datasource-selector.png)

### Selecting Datasources

The control shows the placeholder **Select Datasource Context**. The dropdown lists every
datasource the user has access to across all projects, not only the datasources of the
current project. It works the same way as the Skills selector.

- **Search**: filters the list by datasource name.
- **Multiselect**: several datasources can be selected at once.
- **Selected first**: selected datasources appear at the top of the list.

For each request in the conversation, the selected datasources replace the datasources
configured on the assistant. The selection is kept for the chat in the browser.

### Default Datasources

When no custom datasource is selected, a `Default: <datasource-name>` badge is displayed.
The badge shows the assistant's default datasources, and these are used for requests. When
a chat starts, the default datasources apply. Clearing the selection reverts the control to
the default datasources.

### Multi-Assistant Chats

Tagging a second assistant in a chat clears the datasource selection in both places, and
the user is notified that the selection was reset. The reset takes place when the assistant
is tagged, before any message is sent. While more than one assistant is tagged, the
Datasources button and the Datasource Context control are hidden in both places. Each tagged
assistant uses its own default datasources.

If the second tagged assistant is removed from the input before a message is sent, the
Datasources button and the Datasource Context control reappear. Once a message is sent with
a second assistant tagged, the controls remain hidden for the rest of that conversation.
