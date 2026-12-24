---
id: workflows-overview
title: Workflows Overview
sidebar_label: Workflows Overview
pagination_prev: user-guide/workflows/workflows-index
pagination_next: user-guide/workflows/create-workflow
sidebar_position: 1
description: Overview of workflows in AI/Run CodeMie - create, manage, and execute multi-assistant workflows, including the Workflow Details page and graph controls
---

<!-- cspell:words XLSB -->

# Workflows Overview

AI/Run CodeMie allows you to design complex logic for interactions between assistants, enabling the creation of fully functional workflows. By executing a series of actions, users can create their own low-code pipelines to handle a wide variety of tasks.

## Accessing Workflows

Select **Workflows** in the left navigation (click **Show Menu** to display item labels):

![Workflows tab in the navigation menu](./images/workflows-overview/workflows-tab-navigation.png)

## Workflow Categories

Workflows are organized into the following categories:

| Category          | Description                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| **My Workflows**  | Workflows created by the user                                                                                      |
| **All Workflows** | Workflows available to the user, except those published to the Marketplace                                         |
| **Templates**     | Ready-made templates for quickly creating and customizing workflows                                                |
| **Marketplace**   | Published workflows, listed here instead of in My Workflows and All Workflows. Any authenticated user can run them |
| **Favorites**     | Workflows marked with a star                                                                                       |

![Workflow categories view](./images/workflows-overview/workflow-categories-view.png)

## Filtering Workflows

The **All Workflows** and **My Workflows** lists provide a filter panel for narrowing the list. Filters can be combined, and the selected values are kept in the page address.

| Filter               | Description                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| **Categories**       | Workflows assigned to the selected categories                           |
| **Project**          | Workflows that belong to the selected projects                          |
| **Integration Type** | Workflows that use the selected integration types                       |
| **MCP Servers**      | Workflows that use the selected MCP servers                             |
| **Created by**       | Workflows created by a selected user (**All Workflows** only)           |
| **Shared**           | All workflows, workflows shared with a project, or workflows not shared |

### MCP Servers Filter

The **MCP Servers** filter shows only workflows that use a selected MCP server:

- Multi-select dropdown with a search field. Typing searches the MCP server catalog by name, and results load after a short delay.
- Shows workflows that use **any** of the selected servers.
- A workflow uses an MCP server when the server is attached and enabled on an assistant node or on a tool node in the workflow configuration. A server that is attached only to a separate Assistant referenced by the workflow is not taken into account.
- Only workflows visible to the current user are listed: own, shared, and marketplace workflows. The count on the **MCPs management** page can be higher, because it includes workflows that are not visible to the current user.
- Pre-selected when opened from the **Workflows** count on the **MCPs management** page. See [MCP Management](../tools_integrations/tools/mcp/mcp-management.md#workflows-filtered-by-mcp-server).
- A server selected through the page address is shown by name even if it is not on the first page of search results.

If no MCP server matches the text typed in the filter search, the dropdown shows `No results found` and the list is not changed. If the page is opened from an address with the `mcp_config_ids` parameter and the MCP server was deleted or does not exist, the list shows the message `This MCP server could not be found.` instead of the generic `No workflows found.` message.

**Clear all** removes the MCP server together with the other filters. The **MCP Servers** filter is not available in **Templates** and **Marketplace**.

## Managing Workflows

### Workflow Actions

Each workflow card has the **Start Chat** and **Start Execution** buttons, a star for [favorites](#marking-workflows-as-favorites) and a **More options** (three dots) menu. Click **More options** to:

- View workflow details
- Copy the workflow link
- Edit the workflow configuration
- Clone the workflow
- Delete the workflow
- Publish the workflow to the Marketplace

**Edit**, **Delete** and **Publish** appear only for users with the rights to manage the workflow.

![Workflow actions menu](./images/workflows-overview/workflow-actions-menu.png)

To open the Workflow Details page, select **View Details** from the **More options** menu.

![View Details option in workflow actions](./images/workflows-overview/workflow-actions-view-details.png)

## Filtering Workflows by Category

The **My Workflows**, **All Workflows** and **Marketplace** pages include a **Categories** filter in the left sidebar. It uses the same categories as assistants and works with categories assigned in the workflow's [configuration](./create-workflow.md#workflow-categories).

![Categories filter on the My Workflows page](./images/workflows-overview/workflows-categories-filter.png)

1. Open **My Workflows**, **All Workflows** or **Marketplace**.
2. In the left sidebar, open the **Categories** dropdown.
3. Select one or more categories. The list updates to show only workflows that have a selected category assigned.
4. To restore the full list, clear the selected categories or click **Clear all** next to **Filters**.

Workflows without categories are hidden while a category filter is applied and are shown again when the filter is cleared.

## Workflow Details Page

The Workflow Details page is the central hub for viewing, running, and managing a specific workflow. It combines the execution history, the workflow graph, the execution output and the workflow configuration on one screen. If the workflow has executions, **View Details** opens the page with the latest execution selected.

![Workflow Details page overview](./images/workflows-overview/workflow-details-page.png)

### Header Actions

The following buttons are available in the page header and above the graph:

| Button                     | Description                                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Back** (arrow)           | Returns to the previous page.                                                                                                  |
| **Clear all executions**   | The broom icon in the header removes all executions of this workflow from the history.                                         |
| **Edit**                   | Opens the workflow editor to modify the workflow configuration. Only visible with edit permissions for this workflow.          |
| **Configuration**          | Opens the **Configure Workflow** side panel with the workflow metadata and YAML.                                               |
| **Info**                   | Shows the **Execution Info** dialog for the selected execution: status, who triggered it, times, runtime and spending metrics. |
| **Export as .md or .html** | Downloads the selected execution. See [Exporting a Workflow Execution](./exporting-workflow-execution.md).                     |
| **Run Chat**               | Creates a new chat session with this workflow as the active agent. The Chat page opens.                                        |
| **Run workflow**           | Opens the **New Workflow Execution** dialog to start a workflow execution with a prompt.                                       |
| **Abort**                  | Visible while the selected execution is in progress. Stops the execution.                                                      |

### Browsing Executions

The page has no separate tabs. The left panel, **Workflow Execution History**, lists the executions of the workflow. Select an execution to see its graph and its nodes in the node list below the graph. Select **Starting Prompt** or a node to see its **Input** and **Result**. Selecting an assistant node opens the [assistant panel](./assistant-panel-in-executions.md). When a workflow has no executions yet, the page shows the graph and the **You don't have any executions yet** message with the **Run Chat** and **Run workflow** buttons.

### Workflow Graph

The visual graph displays all states (nodes) and their transitions (edges) in the workflow.

The graph toolbar at the bottom of the graph panel provides the following controls:

| Control          | Description                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **+** (Zoom in)  | Increases the zoom level of the graph.                                                                                                          |
| **−** (Zoom out) | Decreases the zoom level of the graph.                                                                                                          |
| **Fit view**     | Automatically scales and repositions the graph so all nodes are visible within the current panel.                                               |
| **Download**     | Saves the current graph view as an image file.                                                                                                  |
| **Expand**       | Expands the graph panel to fill the entire viewport, hiding other page elements for a focused view. To exit, click **Collapse** or press `Esc`. |

:::tip Fullscreen graph view
Use the **Expand** button to view complex workflows in fullscreen mode — especially useful during demos or knowledge-sharing sessions.
:::

### Configuration Panel

Click **Configuration** in the page header to open the **Configure Workflow** panel on the right.

#### YAML Configuration

The **Yaml configuration** section of the panel shows the full YAML configuration of the workflow in a read-only code block. Use the buttons in the top-right corner of the code block to expand it, copy the YAML to the clipboard, or download it. **Edit** next to the section title opens the workflow editor.

#### Workflow Information

The top of the panel displays workflow metadata:

| Field           | Description                                                                              |
| --------------- | ---------------------------------------------------------------------------------------- |
| **Name**        | The workflow name and its avatar.                                                        |
| **ID**          | The unique identifier of this workflow. Click the copy icon to copy it to the clipboard. |
| **Description** | The workflow description.                                                                |
| **Configure**   | Opens the workflow configuration form.                                                   |

## Starting Workflow in Chat Mode

Launch workflows within a chat interface, preserving conversational context and minimizing context switching. The chat prompt serves as the initial input for the workflow.

1. Click the **Start Chat** button on the workflow card

   ![Workflow in chat mode](./images/workflows-overview/workflow-chat-interface.png)

2. Enter the prompt in the chat interface and send it. If the workflow has [conversation starters](./create-workflow.md#conversation-starters), they are shown under the greeting. Click a starter to copy its text to the prompt field, edit the text if needed and send it.

   ![New workflow chat with three conversation starters under the greeting](./images/workflows-overview/workflow-chat-conversation-starters.png)

3. The workflow executes with the message as the initial input

4. Monitor progress and view results in the chat. The response shows the executed states and the workflow result. The highlighted **Open execution page** icon in the message action bar below the response opens the execution page (see the next section).

   ![Chat with the prompt, the workflow response and the highlighted Open execution page icon](./images/workflows-overview/workflow-chat-execution-link.png)

### Opening the Execution Page from Chat

Each workflow response message in chat mode includes an **Open execution page** icon in the message action bar. Click it to open the full workflow execution page for that specific message in a new tab — where you can review execution steps, states, and detailed output.

### Attaching a File in Chat Mode

A file can be attached to a message in chat mode. When the message starts an execution, only the first attached file is passed to the workflow. To pass several files to one execution, attach them in the **New Workflow Execution** window (see [Starting Workflow in Execution Mode](#starting-workflow-in-execution-mode)).

**To attach a file:**

1. In the chat input area, attach a file using either method:
   - Click the **paperclip** icon in the input toolbar to open a file picker
   - Drag and drop the file into the chat window
2. The uploaded file appears as a chip with the file name and type and the options to download or remove it.
3. Send your message to start the workflow execution.

![Chat input with an attached file before sending](./images/workflows-overview/workflow-chat-file-attachment.png)

### Chat History

Workflow chat history works the same way as with regular assistants. Workflow conversations are reviewed in **Chats**. The sidebar lists **Recent Assistants**, **Recent Chats** and **Folders**.

## Starting Workflow in Execution Mode

The standard way to launch a workflow with a dedicated execution interface.

1. Click the **Start Execution** button on the workflow card (or **Run workflow** on the Workflow Details page):

   ![Start Execution button](./images/workflows-overview/start-execution-button.png)

2. Enter the prompt in the **New Workflow Execution** window. The paperclip icon in the prompt field attaches files:

   ![New Workflow Execution window](./images/workflows-overview/new-execution-window.png)

   The prompt input field may display a hint set by the workflow creator to guide what input is expected.

3. Click **Create** to initiate the execution. **Cancel** closes the window without starting a run.

### Attaching Files

In the **New Workflow Execution** window, several files can be attached to one execution. After the execution completes, open it in **Workflow Execution History**. The input of a state contains one `File attached:` line per file that was passed to the execution. The screenshot shows a run started with two files:

![State input with two File attached lines](./images/workflows-overview/workflow-execution-multi-file-result.png)

**Supported file types and limits:**

| Parameter     | Value                                                                        |
| ------------- | ---------------------------------------------------------------------------- |
| Max files     | 20 per execution                                                             |
| Max file size | 100 MB per file                                                              |
| File formats  | PPTX, DOCX, XLSX, XLSB, PDF, CSV, JPEG, PNG, JPG, GIF (others as plain text) |

**How files are available in workflow steps:**

Each file passed to the execution is appended to the task description of assistant states:

```text
File attached: filename.ext
```

The full list of file names is also accessible via the `{{file_names}}` context variable in YAML task templates or tool arguments.

### Monitoring Execution

After an execution starts, the Workflow Details page opens with the new execution selected:

![Workflow Execution page](./images/workflows-overview/workflow-execution-page.png)

#### Inspecting runtime contract findings

When [runtime checks](./configuration/workflow-states.md#runtime-contract-checks) are enabled,
open an execution from **Execution History** or the
[workflow chat](#opening-the-execution-page-from-chat).

1. Select the contract findings summary to jump to the first node with a finding. The execution
   graph and state list also show counts next to affected nodes. Select a node to open its details.
2. Read **Input contract** and **Output contract** in the execution drawer. Expand an iterator
   row to inspect findings for each item.
3. Use the provenance in a missing-input finding to see the expected producers, the node that
   removed the field, or the sources checked. Select a linked source to open that node's details.

In this run, `review-topic` is missing the required `topic` field. The finding links to
`prepare-topic` as its expected producer.

![Execution graph and findings drawer showing the missing topic and its linked expected producer](./images/workflows-overview/runtime-findings-provenance.jpg)

If the summary shows a count such as **3 not shown**, those findings exceeded the per-execution
storage cap. See [Runtime findings](./configuration/workflow-states.md#runtime-findings) for
response fields and counting rules.

### MCP Sign-In During Execution

An agent in a workflow can use an [MCP server](../tools_integrations/tools/mcp/adding-an-mcp-server.md) that requires an OAuth2 sign-in. The agent does not have to be the first one in the run: any agent, including one inside a sub-workflow, can start the sign-in. When such an agent is reached before the user has signed in, the execution stops with the **AUTHENTICATION_REQUIRED** status instead of failing, and the execution page offers the sign-in directly. The run does not need to be restarted.

#### Signing In and Continuing the Run

1. Open the stopped execution from **Workflow Execution History**. The **MCP sign-in required** panel lists every MCP server that the run is waiting on. Each server shows the **Action required** badge.

   ![MCP sign-in required panel on the execution page, listing the Team wiki server with a Sign in button](./images/workflows-overview/workflow-mcp-sign-in-required.png)

2. Click **Sign in** next to a server. The row shows the redirect URI of the sign-in flow. Click **Continue** to proceed, or **Cancel** to go back.

   ![Confirmation step with the redirect URI and the Continue and Cancel buttons](./images/workflows-overview/workflow-mcp-sign-in-confirm.png)

3. Complete the sign-in in the window that opens, and approve the access requested by the MCP server.

4. When the sign-in succeeds, the server row changes to **Authenticated**.

   ![Server row with the Authenticated badge after a successful sign-in](./images/workflows-overview/workflow-mcp-authenticated.png)

5. Once every listed server is authenticated, the execution continues automatically from the agent that stopped. Agents that already finished are not run again, and the status changes from **AUTHENTICATION_REQUIRED** to the final status of the run.

   ![Execution that continued after the sign-in and finished with the Succeeded status](./images/workflows-overview/workflow-mcp-run-resumed.png)

The execution keeps its number, input and results. The node list shows the agent that stopped, followed by the same agent completing after the sign-in.

:::info
When several MCP servers are listed, all of them must be authenticated before the run continues. The **Resume** button on the page is enabled after the last server is authenticated and can be used to continue the run manually if it does not start on its own.
:::

#### Parallel Branches and Sub-Workflows

- **Parallel and map nodes**: after the sign-in, the node that required it completes and the other nodes of the run continue as usual.
- **Sub-workflows**: after the sign-in inside a sub-workflow, the sub-workflow completes and the parent workflow continues.

:::note
The sign-in is stored per user and per MCP server. Each OAuth2 MCP server used by the run is listed and signed in to separately.
:::

:::warning
Only one sub-workflow per run can wait for sign-in at a time. Editing the workflow after the run has stopped does not change that run: a new run must be started to use the edited workflow.
:::

### Execution Controls

During execution, you can:

- **View Progress**: Monitor the execution status in the **Workflow Execution History** panel and the status of each node in the node list under the graph
- **Run workflow**: Start a new execution of the workflow
- **Abort**: Stop a running execution

![Abort button on a running execution](./images/workflows-overview/execution-abort-in-progress.png)

:::info
The header **Abort** button is only available while the workflow is actively executing. An aborted execution gets the **Aborted** status.

When an execution is **Interrupted**, select the interrupted node: its header shows **Abort**, **Edit** and **Continue**. Use them to stop the execution, edit the node output, or continue the run.
:::

### Execution History

All workflow executions are saved in the execution history. Switch between past executions by clicking on them in the **Workflow Execution History** panel. Each entry shows the execution number, status, start and finish time and runtime:

![Workflow execution history](./images/workflows-overview/execution-history-panel.png)

## Marking Workflows as Favorites

Any workflow can be marked as a favorite for quick access. Click the star icon (**Add to favorites**) on a workflow card to save it. All favorite workflows are listed under **Favorites** in the workflow categories on the left. To remove a workflow from favorites, click the filled star and confirm with **Remove**. Hosted applications can be starred as well. See [Favorite Hosted Applications](../applications/hosted-applications/favorites.md).

See [Favorites](../assistants/favorites.md) for full details.

![Favorites view with a starred workflow](./images/workflows-overview/workflows-favorites-page.png)

## Node Call History

Each node in a workflow execution records the individual LLM and tool calls it made. To view them, open an execution, select the node in the node list at the bottom of the execution page, below the workflow graph, and click **Call history**. The popup lists every call with its status, input, and result, and provides **Download** and **Copy to clipboard** actions to export the calls as JSON.

See [Exporting Node Call History](./exporting-node-call-history.md) for the full steps and the exported JSON structure.
