---
id: create-assistant
sidebar_position: 1
title: Create Assistant
pagination_prev: user-guide/assistants/assistants-overview
pagination_next: user-guide/assistants/sharing-assistants
description: Build custom AI assistants tailored to your specific needs and workflows
---

# Create Assistant

Create custom assistants tailored to your specific needs. We recommend starting with assistant templates to familiarize yourself with the platform before building custom assistants.

## Creating an Assistant

You can create an assistant in two ways: manually or using AI generation.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ai" label="Generate with AI" default>

You can create an assistant using AI generation, which automatically configures the assistant based on your requirements.

1. Navigate to the **Assistants** section.

2. Click **+ Create Assistant** in the Project Assistants menu.

3. In the **Generate Assistant with AI** popup, describe your main idea and requirements for the assistant.

4. If you enable the **Include tools** toggle, the platform recommends features and tools that fit the assistant's goals.

   ![Generate with AI popup](./images/generate-assistant-with-ai.png)

5. After clicking the **Generate with AI** button, the AI will configure the assistant for you—including its name, description, conversation starters, and system instructions.

:::info AI-Powered Configuration
Generate with AI analyzes your requirements and automatically sets up the assistant with appropriate configuration, saving time on initial setup and ensuring best practices.
:::

</TabItem>

<TabItem value="manual" label="Manual Creation">

1. Navigate to the **Assistants** section.

2. Click **+ Create Assistant** in the Project Assistants menu:

   ![Create Assistant button](../images/image118.png)

3. Configure the assistant properties:

   ![Assistant Configuration](../images/image182.png)

**Configuration Fields**

| Field                              | Description                                                                                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Project**                        | The project where the assistant will be created                                                                                                                                   |
| **Shared with Project**            | Enable to allow team members to view and use the assistant. To share with specific users only, see [Share with Specific Users](./sharing-assistants.md#share-with-specific-users) |
| **Name**                           | Descriptive name for the assistant                                                                                                                                                |
| **Slug**                           | Unique human-readable identifier for sharing (e.g., `my-custom-assistant`)                                                                                                        |
| **Description**                    | Brief description of the assistant's purpose and capabilities                                                                                                                     |
| **System Instructions**            | Core prompt that defines the assistant's behavior and responses                                                                                                                   |
| **Icon URL** (Optional)            | URL to an image for the assistant's avatar                                                                                                                                        |
| **Data Source Context** (Optional) | Project documentation or Git repository for context                                                                                                                               |
| **Available Tools**                | Tools and integrations to extend the assistant's capabilities                                                                                                                     |

**Slug Configuration**

The slug creates a unique URL for sharing your assistant:

![Slug example](../images/image86.png)

:::tip
Only fill in the slug field if you plan to share the assistant with others.
:::

**Variables**

Use variables in system instructions to create dynamic prompts:

**Static Variables:**

- **Current User**: The email address of the current user
- **Date**: Current date and time

Click on a variable to insert it into your System Instructions.

**Dynamic Variables:**

Use the **Manage Prompt Vars** button to create custom dynamic variables for your specific use case.

:::note
When you share an assistant with your project, all team members can set their own values for prompt variables without affecting each other or the assistant's defaults. See [Personalizing Prompt Variables](./sharing-assistants.md#personalizing-prompt-variables).
:::

**Managing Sensitive Prompt Variables**

Sensitive prompt variables allow you to securely store credentials, API keys, passwords, and other confidential information that your assistant needs. These variables are encrypted and masked in the UI to protect sensitive data.

**Key Features:**

- **Encryption**: Sensitive variable values are encrypted for security
- **Masking**: Values are displayed as `**********` in the UI
- **Shield Icon**: Visual indicator for sensitive fields with "Encrypted credential" tooltip
- **User-specific Values**: Each user can have their own values for sensitive variables
- **Thread Safety**: Values are isolated between concurrent requests

**Configuration:**

1. Click **Manage Prompt Vars** button in the System Instructions section:

   ![Manage Prompt Vars Button](./images/edit-assistant-prompt-vars-button.png)

2. In the Variables table, configure your prompt variables:
   - **Key**: Variable name (used as `{{your_variable}}` in system instructions)
   - **Default Value**: The value to use (will be masked if marked as sensitive)
   - **Description**: Optional explanation of the variable's purpose
   - **Sensitive**: Check this box to mark the variable as sensitive

   To edit the sensitive status of an existing variable:
   - Click the **pencil icon** (edit) next to the variable
   - Check or uncheck the **Sensitive** checkbox
   - Click the **checkmark icon** to apply changes
   - Click **Save** button in the dialog to save all changes
   - Click **Save** button in the assistant window to finalize

   ![Manage Prompt Variables Dialog](./images/manage-prompt-variables-sensitive.png)

3. When editing a variable, you'll see the shield icon next to sensitive fields:

   ![Editing Sensitive Variables](./images/manage-prompt-variables-compact.png)

**Use Cases:**

- **API Credentials**: Store API keys for external services (e.g., `{{API_KEY}}`)
- **Authentication Tokens**: Manage access tokens securely (e.g., `{{ACCESS_TOKEN}}`)
- **Database Passwords**: Store database credentials (e.g., `{{DB_PASSWORD}}`)
- **Service Accounts**: Manage service account credentials
- **Custom Fields**: Any sensitive data specific to your workflow (e.g., `{{JIRA_TOKEN}}`)

**Example Usage in System Instructions:**

```
You are a DevOps assistant with access to infrastructure tools.

Use the following credentials when needed:
- API Key: {{API_KEY}}
- Database Password: {{DB_PASSWORD}}
- Service Token: {{SERVICE_TOKEN}}

Always use these credentials securely and never expose them in responses.
```

:::warning Important

- Sensitive variables are marked with a shield icon in the UI
- Values are encrypted and only decrypted when needed by the assistant
- Each user can override sensitive variable values with their own credentials
- Backward compatibility is maintained - variables without the sensitive flag default to non-sensitive
- **Once a variable is marked as sensitive and saved, the value cannot be recovered if you uncheck the sensitive flag** - it will remain masked as `**********`. You will need to re-enter the value if you want to convert it back to a regular variable.
  :::

</TabItem>
</Tabs>

## Tools Configuration

Select tools to extend your assistant's capabilities:

![Tools configuration example](../images/image14.png)

:::warning Performance Consideration
Each tool requires additional computing power, which may increase response time. Select only the tools your assistant needs.
:::

:::info Default Datasource Tools
Attaching a code data source automatically selects **Get Repository File Tree** and **Search Code Repo**, and attaching a
knowledge base data source selects **Search Knowledge Base**. These tools can be deselected like any
other tool, for example to keep **Get Repository File Tree** from loading the whole file tree of a very large
repository. See [Default Datasource Tools](../tools_integrations/tools/codebase-tools.md#default-datasource-tools).
:::

:::info Integration Required
Most tools require prior integration setup before they can be used. When you save the
assistant, the platform automatically validates that all required integrations are
configured. If any are missing, a **Missing Integrations** modal appears with options to
add them or skip validation. See [Integration Validation During Assistant Save](../tools_integrations/integrations/index.md#integration-validation-during-assistant-save).
:::

## Limit Tool Output Tokens

Large tool outputs — a full file read, a long API response, or a wide search result — can
consume a significant share of the model's context window. The **Limit Tool Output Tokens**
setting caps, per assistant, how many tokens a single tool's output may contribute to the
conversation.

The setting is located in the assistant configuration form, inside the **Extra configuration**
section, alongside **LLM model**, **Temperature**, and **Top P** (or **Effort** for reasoning
models, see [Effort](#effort)).

![Limit Tool Output Tokens field in the Extra configuration section](./images/limit-tool-output-tokens.png)

**Behavior**

- When the field is left empty, each tool applies its own built-in output limit. This is the
  default behavior.
- When a value is set, it acts as a single, assistant-wide cap that overrides every tool's
  individual default, including per-MCP-server limits. Tool outputs larger than the limit are
  truncated before they reach the model.

**Field rules**

| Property       | Behavior                                                               |
| -------------- | ---------------------------------------------------------------------- |
| Default state  | Empty — no assistant-specific limit is applied                         |
| Accepted input | Positive whole numbers only                                            |
| Placeholder    | `30000` is shown as a hint only; it does not set a value automatically |
| Persistence    | A saved value is retained and shown again when the assistant is edited |

:::tip
Lower the limit for an assistant that calls tools returning very large payloads, to preserve
context space for reasoning. Raise it — or leave it empty — when the full tool output is needed
for accurate answers.
:::

:::note
The `30000` placeholder is a visual hint only. Until a value is entered and saved, the assistant
continues to use each tool's own default limit.
:::

## Effort

Reasoning models (for example Claude 4.6 and later, GPT-5.x, o-series and Gemini 3) take a
discrete **Effort** level instead of a sampling temperature. Effort controls how much the model
thinks before it answers: a higher level usually gives more thorough answers but uses more tokens
and takes longer.

The setting is located in the **Extra configuration** section of the assistant configuration
form. It is shown only when the selected **LLM model** supports effort; for such models it
replaces **Temperature** and **Top P**.

![Effort dropdown in the Extra configuration section for a reasoning model](./images/effort-assistant-dropdown.png)

Models without effort support keep the **Temperature** and **Top P** fields:

![Temperature and Top P fields for a model without effort support](./images/effort-assistant-temperature-model.png)

**Behavior**

- The levels in the dropdown are the ones the selected model supports. Possible levels are
  `low`, `medium`, `high`, `xhigh` and `max`; most models offer only a subset.
- When no effort is selected, the model uses its provider's default.
- Selecting an effort clears any saved **Temperature** and **Top P** values.
- Changing the **LLM model** resets **Effort**, **Temperature** and **Top P**.
- Selecting `xhigh` or `max` shows a non-blocking warning: _"Higher effort increases model
  thinking and may significantly increase token usage."_

  ![Token usage warning shown when the max effort level is selected](./images/effort-assistant-max-effort-warning.png)

- A saved effort is shown in the **Configuration** block of the assistant details page.

**Field rules**

| Property       | Behavior                                                                 |
| -------------- | ------------------------------------------------------------------------ |
| Default state  | Empty — the provider's default effort is used                            |
| Accepted input | One of the levels listed for the selected model                          |
| Visibility     | Shown only for models that support effort, in place of Temperature/Top P |
| Persistence    | A saved value is retained and shown again when the assistant is edited   |

:::tip
Start with `medium` or leave the field empty. Use `high` or above for tasks that need deep
analysis, such as complex code changes or multi-step planning, and lower levels for simple,
latency-sensitive tasks.
:::

:::note
If a model supports a lower maximum than the stored value (for example after the assistant is
moved to another model through the API), the platform lowers the effort to the highest level the
model supports instead of failing the request.
:::

## Tool Output Visibility

The **Hide tool outputs from end users** toggle controls whether end users can see tool calls and
intermediate outputs while chatting with the assistant. The toggle is located in the header of
the **Tools configuration** section of the assistant configuration form, to the right of the
**Allow to override** toggle, and is also available from the in-chat assistant editor. It is
shown for all assistants, including those for which the **Tool calls** and **Allow to override**
controls are not displayed.

![Hide tool outputs from end users toggle in the Tools configuration section of the assistant form](./images/tool-output-visibility-section.png)

The toggle has two states:

| State        | Behavior                                                                                                                                                                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Disabled** | Default. Conversation-level tool output settings behave as before; end users can still toggle tool output visibility per chat.                                                                                                                                                       |
| **Enabled**  | End users see only the final assistant response. Tool calls, intermediate outputs, raw payloads, and execution traces stay hidden, and the **Hide tool outputs** switch in the chat configuration panel (**General** > **Tool outputs**) is hidden while a chat uses this assistant. |

Two info icons next to the toggle show tooltips on hover:

- The first icon is always visible and explains that, when enabled, end users see only the
  final assistant response, and that conversation settings cannot turn tool details back on.
- The second icon appears only while the toggle is enabled and clarifies that the restriction
  applies to everyone chatting with the assistant, including its creator:

  > This applies to everyone chatting with this assistant, including you. Turn it off to
  > inspect tool execution while testing.

:::info
Enforcement happens on the server, not only in the UI. Hidden tool details are stripped from
the chat response, conversation history, live replay, shared conversation pages, and
exported transcripts — the per-conversation client toggle cannot turn them back on for a
flagged assistant. Full tool outputs are still stored; only what is served to end users is
filtered.
:::

:::note
Tool output passed between a parent assistant and its sub-assistants, or between assistants
in a workflow, is internal orchestration data and is not affected by this setting.
:::

### Using with the CodeMie SDK

The flag is exposed on the assistant model as `hide_tool_outputs` (boolean, default `false`)
in both the Python and Node.js SDKs.

**Python**

```python
from codemie_sdk.models.assistant import AssistantCreateRequest

# Create an assistant with tool outputs hidden from end users
client.assistants.create(
    AssistantCreateRequest(
        name="Support Agent",
        description="Customer-facing support assistant",
        system_prompt="...",
        project="proj",
        llm_model_type="gpt-4.1",
        hide_tool_outputs=True,
    )
)
```

**Node.js**

```typescript
// Create an assistant with tool outputs hidden from end users
await client.assistants.create({
  name: 'Support Agent',
  description: 'Customer-facing support assistant',
  system_prompt: '...',
  project: 'proj',
  llm_model_type: 'gpt-4.1',
  context: [],
  toolkits: [],
  conversation_starters: [],
  mcp_servers: [],
  assistant_ids: [],
  hide_tool_outputs: true,
});
```

:::warning
The SDK `update` methods replace the whole assistant configuration, so they cannot change
`hide_tool_outputs` on its own. To change the flag on an existing assistant, use the
**Hide tool outputs from end users** toggle in the UI, or load the assistant, change the field, and send the
full configuration back. Sending only the required fields resets the assistant's tools, data
sources, and conversation starters.
:::

:::tip
On update, leaving `hide_tool_outputs` out keeps the stored value. In the Python SDK the field
is sent only when it was set explicitly on the request object, and `hide_tool_outputs=False`
turns the setting off.
:::

The field is also present on the assistant detail response and on the assistant data
attached to conversation messages, so client code can check whether an assistant hides tool
outputs before rendering tool-related UI.

## Smart Tools Selection

The **Enable Smart Tools selection** toggle, located above the **Tools configuration** section,
lets the assistant choose its tools and skills for each request instead of always offering the
model every tool configured manually. The toggle is shown only when Smart Tool Selection is
enabled on the platform level.

![Enable Smart Tools selection toggle in the assistant configuration form](./images/smart-tools-selection.png)

**How to enable**

1. Switch on **Enable Smart Tools selection**.
2. Click **Save**. The assistant details page shows **Smart Tools: ON** under **Tools & Capabilities**.

**Behavior**

| State   | Behavior                                                                                                                                                                |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **On**  | For each request, the assistant uses the tools it finds relevant, based on the request and the conversation history. Tools required by attached skills are always added |
| **Off** | The assistant uses only the tools selected in **Tools configuration**, up to the configured tool limit                                                                  |

- Narrowing applies only when enough tools are found. The threshold is a platform setting. With
  fewer tools, all found tools are used. The tools picked in the form are used only when no
  relevant tool is found.
- Tools picked in the form do not decide which tools run. While the toggle is on, tool checkboxes,
  **Select all**, MCP server toggles, plugin selections, and **Automatic credentials lookup** switches stay visible but cannot be changed. Earlier
  selections are kept and become active again when the toggle is switched off.
- No limit applies to the number of tools that can be added to the assistant in this mode.
- Tools of the assistant's data sources and MCP servers are always available, even though the
  MCP server toggles cannot be changed.
- Integration (credential) dropdowns remain editable, and a credential chosen for a tool is applied
  whenever that tool is selected for a request.
- A new MCP server added in this mode defaults to using all of its tools.
- If no relevant tool is found, the tool lookup fails, or the request has no text, the assistant
  falls back to the configured toolkits and the tools required by attached skills.

:::info Tools Requiring Explicit Enablement
Web search and code interpreter are added only when the matching feature is available and
switched on for the request in the chat. Image generation is added only when it is enabled for
the assistant and not switched off for the request. Code and Git tools are added whenever the
assistant has a code data source. See [Chat Input Settings](./chat-input-settings.md).

Only the tools picked in **Tools configuration** use the integration pinned to the assistant.
All other tools use the integration settings of the user running the request, or of the project
when the user has none. A tool without a matching integration is skipped.
:::

:::note
Smart Tools selection does not guarantee a tool call; the model may still answer directly. The
feature is available only when it is enabled on the platform level. For details, see
[Smart Tool Selection](../tools_integrations/tools/overview.md#smart-tool-selection).
:::

## File Attachments

The **File attachments** section controls whether users can attach files when chatting with
the assistant.

![File attachments toggle in the assistant configuration form](./images/assistant-file-attachments-toggle.png)

The section contains a single **Enable file attachments** toggle:

| State        | Behavior                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------- |
| **Enabled**  | The paperclip icon appears in the chat input toolbar; users can attach files to messages |
| **Disabled** | The paperclip icon is hidden; file uploads are not available for this assistant          |

:::info
File attachments are enabled by default for new assistants. Disable this setting when the
assistant's use case does not involve file analysis, or when file uploads should be
restricted for compliance or security reasons.
:::

## Managing Your Assistant

4. Once created, your assistant appears in the **My Assistants** menu:

   ![My Assistants list](../images/image164.png)

5. Use the action menu to manage your assistant:

   ![Assistant actions](../images/image109.png)

   Available actions:
   - **Edit**: Modify assistant configuration
   - **Delete**: Remove the assistant
   - **Clone**: Create a copy
   - **Publish to Marketplace**: Share with the community
   - **Copy Link**: Get shareable URL
   - **View Details**: See full configuration

6. Click the **Chat** icon to start a conversation. The assistant will also appear in the quick Assistants list for easy access.
