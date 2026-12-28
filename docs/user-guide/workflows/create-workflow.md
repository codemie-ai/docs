---
id: create-workflow
title: Create Workflow
sidebar_label: Create Workflow
pagination_prev: user-guide/workflows/workflows-overview
pagination_next: user-guide/workflows/subworkflows
sidebar_position: 2
description: Step-by-step guide to creating custom workflows using the Visual Workflow Editor in AI/Run CodeMie
---

# Create Workflow

This guide shows you how to create workflows in AI/Run CodeMie using the Visual Workflow Editor—the easiest and fastest way to build automated processes.

## Prerequisites

Before creating a workflow, ensure you have:

- A clear understanding of the workflow's purpose and desired outcome
- Assistants configured for the tasks your workflow will perform
- Any required integrations set up (Jira, Confluence, Git, etc.)

## Creating a New Workflow

1. Go to the **Workflows** section in the left navigation.
2. Click **Create Workflow** in the upper right corner of the workflow list (it is available on **My Workflows**, **All Workflows**, **Templates** and the other workflow pages):

   ![Create Workflow button highlighted on the My Workflows page](./images/create-workflow-button.png)

The **Create Workflow** page opens with the Visual Workflow Editor, an empty canvas that contains only the **Start** and **End** nodes.

## Building Workflows with the Visual Editor

The **Visual Workflow Editor** is a drag-and-drop interface that makes building workflows intuitive and visual. Instead of writing YAML code, you design workflows graphically.

![Workflow editor with Check, save actions, and Workflow Config outlined](./images/editor-controls.png)

The orange rectangles identify **Check**, the save actions, and **Workflow Config**.

:::tip Learn by Watching
Watch this [video walkthrough of the Visual Workflow Editor](https://youtu.be/zacMZpM5MNU?si=dML07SgqFmL56TjQ) to see all features in action.
:::

## Visual Editor Interface

The Visual Workflow Editor consists of three main areas that help you design and manage workflows efficiently.

### Left Sidebar: Nodes Palette

The **Nodes** panel on the left of the canvas (**Drag to canvas**) contains all available node types organized by group. Use the **Collapse sidebar** button in the panel header to collapse it.

**Control:**

- **Conditional**: Branching logic with if/else conditions
- **Switch**: Multi-path routing based on values
- **Iterator**: Loop through collections of data

**Action:**

- **Assistant**: AI-powered processing with assistants
- **Tool**: External system integrations (Jira, Confluence, etc.)
- **Custom**: Execute custom code or scripts
- **Transform**: Transform data structures between states
- **Sub-Workflow**: Run another workflow as a step (shown only when the feature is enabled on the instance)

**Other:**

- **Note**: Add documentation and comments to your workflow

To add a node, click it in the panel or drag-and-drop it onto the canvas. A node added with a click opens its **Node configuration** panel right away.

### Bottom Left: View Controls

Visual controls for managing your workflow view:

- **Zoom In/Out**: Adjust the canvas zoom level
- **Fit View**: Automatically fit the entire workflow in the viewport
- **Lock/Unlock**: Lock the canvas to prevent accidental changes
- **Download**: Export the workflow schema as an image

### Upper Right: Workflow Actions & Configuration

This section provides essential tools for managing your workflow:

**Action Buttons:**

- **Cancel**: Discard changes and exit without saving
- **Save**: Save the current workflow configuration
- **Save and Run**: Save the workflow, then open the run dialog unless contract warnings need review

**Workflow Tools:**

- **Check**: Validate the current configuration without saving or executing it
- **Issues**: Open the findings from the latest check or save
- **Load Example**: Load a pre-built example workflow as a starting point (shown only when a new workflow is created)
- **Documentation**: Open this documentation
- **Beautify**: Automatically organize and align nodes for better visual layout
- **Undo**: Revert to the previous state (appears after making changes)
- **YAML**: Open the YAML configuration of the workflow to view or edit it
- **Workflow Config**: Access Basic and Advanced configuration settings

### Workflow Configuration Menu

Click the **Workflow Config** button to access configuration options:

**Basic Tab:**

![Basic tab of the Workflow configuration panel](./images/visual-editor-basic-config.png)

Configure essential workflow settings:

- **Project name**: Select the project where you want to add the workflow
- **Shared with Project Team**: Enable to make the workflow visible to the project team
- **Name\*** (Required): The workflow name
- **Description**: Brief explanation of the workflow's purpose and features
- **Start Hint**: Custom text displayed below the prompt input field when users start a workflow execution.
- **Conversation starters**: Optional. Up to 4 example prompts shown to users in a new chat with the workflow. See [Conversation Starters](#conversation-starters).
- **Upload logo** or **Icon URL**: Upload an image or link to one for the workflow avatar (PNG, JPEG or SVG, up to 512 KB)
- **Categories**: Optional. Select up to 3 categories that describe the workflow's use case. The list is the same as for assistants. The field is at the bottom of the tab, below **Icon URL**: scroll down in the panel to reach it. See [Workflow Categories](#workflow-categories).

:::info Required Fields
Fields marked with an asterisk (\*) are required and must be filled in before saving the workflow.
:::

#### Conversation Starters

Conversation starters are example prompts that show users what to ask or provide when they begin a chat with the workflow. They are displayed under the greeting in a [workflow chat](./workflows-overview.md#starting-workflow-in-chat-mode) that has no messages yet. The **Conversation starters** field is on the **Basic** tab of the **Workflow Config** panel, below **Start Hint**.

![Conversation starters field with three starters on the Basic tab of the Workflow configuration panel](./images/workflow-config-conversation-starters.png)

To configure conversation starters:

1. Enter the text of the first starter. To add another one, click **Add** and fill in the new field.
2. To change a starter, edit its text. To remove it, click the delete icon next to it.
3. Click **Save** in the panel, then save the workflow.

The following rules apply:

- A workflow can have up to 4 conversation starters.
- Each starter can contain up to 200 characters. The form cannot be saved while a starter exceeds the limit.
- Empty starters are not saved.
- If no starters are configured, none are shown in the chat.

:::note
**Start Hint** and **Conversation starters** are independent fields. The start hint is shown when a workflow execution is started, and conversation starters are shown in the workflow chat.
:::

#### Workflow Categories

The **Categories** field is a multi-select dropdown located below **Icon URL** at the bottom of the **Basic** tab of the **Workflow Config** panel. Each option has a checkbox and a short description, and a search box helps to find a category.

![Categories dropdown with two categories selected in the Workflow Config panel](./images/workflow-config-categories-field.png)

- Selecting categories is optional. A workflow can be saved with no categories.
- A maximum of 3 categories can be selected. Once 3 are chosen, additional options cannot be selected until one is removed.
- Selected categories are saved with the workflow and pre-filled when the workflow is edited again.
- Categories assigned here are used to [filter workflows](./workflows-overview.md#filtering-workflows-by-category) on the **My Workflows**, **All Workflows** and **Marketplace** pages.

:::note
Categories are managed centrally and shared with assistants. See [Assistant Categories Management](../assistants/assistant-categories-management.md). This is the same field that is used when [publishing to the Marketplace](./marketplace-publishing.md#selecting-categories): the publish dialog starts with the workflow's current categories, and publishing saves the chosen categories to the workflow, replacing the previous selection.
:::

**Advanced Tab:**

![Advanced tab of the Workflow configuration panel with the Performance, Retry Policy and Context Compression sections expanded](./images/visual-editor-advanced-config.png)

- **Summarization Settings**: The **Enable Summarization** switch (on by default), **Tokens Limit Before Summarization** (placeholder 100000) and **Messages Limit Before Summarization** (placeholder 20)
- **Performance Settings**: **Max Concurrency** (parallel task execution, placeholder 10) and **Recursion Limit** (placeholder 25)
- **Retry Policy**: **Max Attempts** (placeholder 10), **Initial Interval (sec)** (1), **Max Interval (sec)** (60) and **Backoff Factor** (2) for failed operations
- **Execution**: The **Expose execution metadata** switch (off by default) sets the YAML key `expose_codemie_execution`. When on, steps can read the execution link, status and usage through `codemie_execution`. See [Execution Metadata](./configuration/context-management.md#execution-metadata).
- **Contracts**: Set workflow validation modes and input-contract coverage, depending on the platform settings.
- **Context Compression (Headroom)**: Compress the context of every assistant node to reduce token usage. It contains the **Enable context compression** switch (off by default), the **Compress user input** and **Compress tool outputs** checkboxes (both selected once compression is enabled), a **Strategy** list (**Lossless**, **Balanced** or **Aggressive**; **Balanced** is shown by default) and a **Reset to defaults** button. Sub-assistants do not inherit this setting. System prompts, assistant replies, attached files and images are not compressed. The section is shown only when Headroom is enabled for the instance. See [Context Compression (Headroom)](../assistants/context-compression.md#set-compression-for-the-whole-workflow)
- **Contracts**: Select the workflow **Save validation** mode and whether input-contract coverage is required

Each section can be expanded or collapsed. The fields show their default values as placeholders.

#### Workflow contract settings

Open **Workflow Config → Advanced** and expand **Contracts**:

- With save-time linking enabled, **Save validation** governs Save, Check, and dry-run. Turn on
  **Require input contracts** to require declared or derived input coverage on every reachable
  state.
- With runtime checks enabled, select **Runtime validation**. **Default (warn)** records
  violations and lets the node continue. Select **strict** to fail a node on a violation when
  the checker successfully records it. Save the settings and use the page-level **Save** to
  update the workflow.

![Workflow Contracts settings with Runtime validation set to warn](./images/workflow-runtime-validation.jpg)

When only runtime checks are enabled, **Contracts** shows **Runtime validation**. Edit
`input_schema` in the YAML editor in that configuration.

See [Validation modes and required coverage](./configuration/workflow-states.md#validation-modes-and-required-coverage)
and [Runtime contract checks](./configuration/workflow-states.md#runtime-contract-checks).

:::info Configuration Sync
Changes made in the Visual Editor are automatically reflected in the YAML configuration, and vice versa. Both views stay synchronized in real-time.
:::

## Working with Nodes

### Adding and Configuring Nodes

1. **Add a Node**: Click a node type in the sidebar or drag it to the canvas
2. **Configure the Node**: Click the node to open its **Node configuration** panel
3. **Set Parameters**: Customize the node's behavior (assistant selection, task prompts, conditions, etc.)
4. **Save Configuration**: Click **Save** in the panel to apply the changes, or **Cancel** to discard them

#### Node contract fields

Select an action node. Its **Contracts** section is expanded by default. The Assistant node below
declares an optional `topic` input and an example-form `reply` output. It inherits **Save validation**
from the workflow and overrides **Runtime validation** with **strict**.

![Assistant node Contracts section with Save validation inherited and Runtime validation set to strict](./images/node-runtime-validation.jpg)

When runtime checks are enabled, a node shows **Runtime validation** in **Contracts** if it has
an input contract field with text or a schema-shaped state output contract. Keep **Use workflow default**
to inherit the workflow mode, or select **warn** or **strict**. Save the node, then use the
page-level **Save**. For a Transform node’s runtime output check, set the state-level
`output_schema` in YAML. The **Output Schema** field in **Transform Configuration** controls the
transform's own output validation. See [Output check details](./configuration/workflow-states.md#when-each-check-runs-and-what-it-reports).

#### Smart Configuration Validation

The Visual Editor provides intelligent configuration assistance for Tool and Custom nodes. When you configure a node, the editor dynamically displays input fields that match the argument schema and type requirements of the selected tool or custom function. As you fill in the configuration, the editor visually alerts you to any missing required fields or type mismatches, helping you catch errors before execution.

The configuration panel prevents you from saving incomplete or invalid node settings, ensuring that your workflow is ready to run without configuration errors. While the editor generates and updates the YAML configuration automatically in the background, you work primarily with a structured, user-friendly interface that guides you through the setup process. If you need direct control over the configuration, the YAML editor view remains available.

#### Assistant Integrations and Saving

An assistant node may use tools whose integrations are not pinned by the assistant author. Such integration slots belong to whoever runs the workflow — resolved automatically or selected personally — so the workflow author does not have to own an integration for them.

Saving the workflow therefore succeeds even when those slots are empty for the author. The save response lists the affected tools as a **warning**, not an error: it is a reminder that these tools will depend on each user's own setup at run time. See [Automatic Credentials Lookup](../tools_integrations/integrations/index.md#automatic-credentials-lookup) for how a slot is resolved, and [Assistant Panel on the Executions Page](./assistant-panel-in-executions.md) for selecting a personal integration from a workflow.

### Duplicating Nodes

Quickly duplicate existing nodes with their configuration:

- **Windows/Linux**: Select a node and press `Ctrl+D`
- **macOS**: Select a node and press `Cmd+D`

The **Duplicate** button in the **Node configuration** panel does the same. It creates a copy of the selected node with all its settings, which can then be modified as needed.

### Connecting Nodes

Connect nodes by dragging from one node's output to another node's input. The editor validates connections in real-time with visual indicators:

- **Green connections**: Valid and properly configured
- **Red connections**: Incomplete or incorrect (needs fixing)

#### Connection Rules

Follow these rules to maintain logical consistency:

- **Start node**: Can connect only to action nodes (Assistant, Tool, Custom, Transform)
- **Conditional and Switch nodes**: Must connect to at least one execution node
- **Iterator nodes**: Act as containers for child execution nodes
- **Action nodes**: Can route to any other node type
- **End node**: Can be connected from any node to mark workflow completion

The system automatically organizes the node layout, validates links, and generates the corresponding YAML configuration in the background.

### Deleting Nodes and Connections

Remove nodes or connections through their configuration windows:

1. Click on the node or connection
2. In the **Node configuration** panel, click the **Delete** button, or press `Delete` or `Backspace`

The node is removed immediately, without a confirmation step.

### Assistant State

Uses an AI assistant to process or generate content. Assistant nodes handle reasoning, decision-making, and content generation tasks.

**Why use Assistant nodes:**

- Clear, understandable steps with AI-powered processing
- Swap or tune assistants independently without changing workflow structure
- Accurate tracking of intermediate logic and outputs via context store

### Tool State

Calls external APIs or integrations (Jira, Confluence, GitHub, etc.) for fast, reliable data access.

**Why use Tool nodes:**

- Fast, reliable, automation-friendly access to external systems and data
- Separates "data gathering" from "reasoning/decision-making" (handled by assistants)
- Secure use of API credentials via `integration_alias`

#### Selecting Tools

![Tool node configuration panel with the Select tool and Select MCP tool buttons](./images/tool-node-configuration.png)

When a Tool node is added to a workflow, the **Node configuration** panel displays two selection buttons:

1. **Select tool** - Opens the **Select Tool** dialog with the **Available Tools** list, grouped by category (for example Access Management, Azure DevOps Work Item, Cloud, Codebase Tools, Project Management, VCS, Data Management, IT Service Management and Quality Assurance). Each category shows whether a tool is selected. Click **Configure Available Tools** in the dialog to manage integrations.

2. **Select MCP tool** - Opens the **Select MCP Server** dialog with the MCP (Model Context Protocol) servers that are installed. MCP servers enable AI agents to access live data sources like file systems, databases, and APIs. If no server is installed, the dialog offers **Browse Catalog** and **Manual Setup**.

Below the buttons the panel provides the **Input Key** and **Tool Result JSON Pointer** fields, the **Enable Tracing** and **Resolve Dynamic Values in Response** switches, the **State ID**, and the **Output contract**. Tools and MCP servers that are already set up are available in the dialogs without additional configuration.

### Custom State

Executes custom code, scripts, or specialized logic for complex data processing.

**Why use Custom nodes:**

- Highest flexibility for specialized business logic
- Implement algorithms or transformations not available in standard nodes
- Bridge gaps between different systems or data formats

### Transform State

Transforms data structures and formats between workflow states using predefined mappings.

**Why use Transform nodes:**

- Fast, deterministic data manipulation
- Reshape data without AI processing overhead
- Reliable, predictable transformations

### Node Type Comparison

| Type      | Flexibility | Speed  | Best For                    | Example Use         |
| --------- | ----------- | ------ | --------------------------- | ------------------- |
| Assistant | High        | Medium | Text, analysis, reasoning   | Generate summaries  |
| Tool      | Low         | High   | API calls, data transfer    | Post to Jira        |
| Custom    | Highest     | Varies | Specialized logic/scripts   | Data transformation |
| Transform | Medium      | High   | Data structure manipulation | Format conversion   |

### Complete Workflow Example

Here's a real-world workflow that demonstrates multiple patterns working together:

This workflow shows:

1. **Linear Flow**: Start → Extract pages → Generate story
2. **Iteration**: Loops through all extracted pages using an Iterator
3. **Processing**: Each story is categorized
4. **Conditional Branching**: Based on `be_found` condition, routes to different Jira creation paths
5. **Parallel Paths**: Backend (Be) and Frontend (Fe) story creation
6. **Convergence**: Both paths lead to End state

This pattern is common for:

- Processing collections of data (pages, tickets, documents)
- Classifying items and routing them appropriately
- Creating tasks in project management systems based on analysis
- Multi-step approval or validation workflows

:::tip Build Similar Workflows
Use the Visual Editor to recreate this pattern for your own use cases. The drag-and-drop interface makes it easy to add iteration, conditionals, and multiple execution paths.
:::

## Viewing Your Workflow

The Visual Editor provides multiple ways to view and edit your workflow:

### Visual workflow view

The main canvas shows your workflow as a connected graph of nodes. Use the view controls to:

- **Zoom**: Adjust the zoom level to see details or get an overview
- **Fit View**: Automatically fit the entire workflow in the viewport
- **Pan**: Drag the canvas to navigate large workflows

### YAML configuration view

Click the **YAML** button to see the generated YAML configuration. The **Workflow configuration** panel opens on its **YAML** tab (next to **Basic** and **Advanced**), and shows how the visual design translates to code. While the YAML tab is open, the node panel and **Beautify** are disabled.

If you need direct control over the workflow configuration, you can switch to YAML editing mode:

1. Click the **YAML** button in the upper right corner
2. Edit the YAML configuration directly in the panel (use **Expand** for a larger editor)

When editing an existing workflow, use **Version History** in the YAML header (or in the editor toolbar) to browse prior versions, compare changes, and restore a previous configuration. See [Workflow Version History](./workflow-version-history.md) for details.

:::info Configuration Sync
The Visual Editor and YAML editor are synchronized. Changes made in one view are automatically reflected in the other.
:::

:::tip When to Use YAML
Switch to YAML editing when you need features like Jinja templating, complex conditional expressions, or when you want to copy/paste configuration blocks. For most workflow creation tasks, the Visual Editor is faster and easier.

For detailed YAML configuration syntax and features, see the [Workflow YAML Configuration Guide](./configuration/introduction.md).
:::

### Editor layout keys in the YAML

Alongside the execution configuration, the Visual Editor stores the canvas layout in the same
YAML document:

- **`meta_states`** — a top-level list holding each node's position, size, and editor node type,
  plus the decision nodes (`switch`, `conditional`) that the editor draws as separate boxes
- **`next.meta_next_state_id`** — links a transition to the decision node that represents it on
  the canvas

These keys are read only by the editor. The execution engine ignores them, and they have no
effect on how a workflow runs.

:::warning Editing YAML outside the editor
When a workflow is modified through the API, the SDK, the CLI, or an IaC pipeline, the existing
`meta_states` block must be carried through unchanged. Dropping it discards the arrangement
someone laid out by hand.

Writing a workflow from scratch without `meta_states` is safe — the editor lays the graph out
automatically the first time it opens, then saves the resulting positions.
:::

## Checking Workflow Contracts

**Check** validates the current configuration without saving it or starting an execution.
Use it after you change a contract, a node, or a connection.

### Read errors and warnings

1. Click **Check**.
2. Read the **Issues** panel. Errors appear before warnings. Informational findings appear under
   **Unverified**, which starts collapsed when other groups are present.
3. Read the coverage count separately from the findings. Full coverage does not prove that the
   requirements passed.

In the example below, **Producer** supplies a number named `value`. **Consumer** requires a
string named `value` and another field named `missing`. Check reports one type warning and one
missing-field error. The error blocks saving even in `warn` mode. Both states have input
contracts, so coverage is still **2 of 2**.

![Issues panel with one error, one warning, full coverage, and the affected node outlined](./images/mixed-errors-and-warnings.png)

**Changes not saved yet** appears when you check a new workflow or one with unsaved edits. It
means the result describes the form on your screen, not a stored workflow. A Check on a saved,
unedited workflow shows no such note.

The **Issues** button shows the number of unresolved findings, and its color follows the most
severe one. If no issues are found, the panel stays closed and a message reports
**No issues found** with the coverage count. A Check that takes longer than 30 seconds stops with
**Check timed out. Try again.** For the outcome rules, see [Requirement outcomes](./configuration/workflow-states.md#requirement-outcomes).

### Find and repair an issue

Select **Go to Issue** on a finding. The editor opens the relevant node configuration and focuses
the field. Here, the missing-field error points to **Consumer → Input contract**.

For a workflow-level finding on **Save validation** or **Require input contracts**, **Go to Issue**
opens **Workflow Config → Advanced** with the **Contracts** section expanded.

When the node form has no control for the field, **Go to Issue** opens the YAML editor instead.
This happens, for example, for a task on a Tool or Transform node, or for a contract key while
contract linking is disabled on the platform.

![Go to Issue focuses the input contract and displays its error message](./images/go-to-issue.png)

To repair this example, remove `missing` from both `properties` and `required`, and change the
type of `value` from `string` to `number`. Apply the node changes with the panel's **Save** button.
Then open **Issues** again.

![Issues marked Resolved after a local edit, with Check outlined](./images/resolved-before-check.png)

**Resolved** means the local field changed. It does not prove that backend validation passed.
An issue without a field location is not marked **Resolved** by a local edit. It is marked
**Resolved** only when you remove its state, and it stays in the list until the next Check or
Save. Click **Check** again. This repaired example returns no issues. Use the page-level **Save** to
store the workflow.

## Saving and Running Workflows

### Save Options

- **Save**: Save the workflow configuration without executing
- **Save and Run**: Save the workflow, then open the run dialog so you can start an execution
- **Cancel**: Discard all changes and exit

#### Saving with contract warnings

When the workflow has [contract](./configuration/workflow-states.md#using-check-in-the-editor)
warnings, the visual editor saves it and stays open. This applies to both **Save** and
**Save and Run**: Save does not return to the workflow list, and Save and Run does not continue
straight to execution. A new workflow switches from the create page to the edit page. The editor
then offers three actions:

- **Saved** is a disabled indicator that confirms the workflow was stored. Warnings do not
  prevent saving.
- **Done** closes the editor.
- **Run anyway** continues to the run dialog despite the warnings. Execution still requires the
  run dialog: enter the input and start the run there.

These actions stay until you edit the workflow. After an edit, **Cancel**, **Save**, and
**Save and Run** return.

The example below keeps only the type mismatch from the previous section. Save succeeds in
`warn` mode. The outlined status and actions confirm that the workflow is saved and that execution
is a separate choice. The **Issues** panel reads **Workflow created with warnings** after the first
save of a new workflow and **Saved with warnings** after a later save.

![Workflow created with warnings, with Done, Saved, and Run anyway outlined](./images/saved-with-warnings.png)

Warnings and informational `UNVERIFIED` results are different. A warning means the analysis
found a likely problem, such as an optional field that a state needs. `UNVERIFIED` means the
analysis could not establish the result, and in `warn` mode it is informational only. Under
`strict`, `UNVERIFIED` results block saving.

### Testing Your Workflow

After creating your workflow:

1. Click **Save and Run** to save and open the run dialog
2. Enter required input parameters in the execution dialog
3. Monitor the execution progress
4. Review the results and debug if needed
5. Iterate and improve based on test results

### Accessing Your Workflows

After saving, your workflow appears in:

- **My Workflows**: Shows workflows you created
- **All Workflows**: Shows all workflows available to you (including shared ones)

Click the **Start Execution** button on any workflow card to run it.

## Best Practices

### Start Simple

Begin with 2-3 nodes and test thoroughly before adding complexity. Use the **Load Example** feature to see a working workflow as a starting point.

### Use Descriptive Names

Name nodes and workflows clearly:

- ✅ `fetch-jira-tickets`, `analyze-requirements`, `generate-report`
- ❌ `node1`, `step2`, `process`

### Organize with Beautify

Use the **Beautify** button regularly to keep your workflow visually organized and easy to understand.

### Test Incrementally

Test each node configuration individually before connecting the complete workflow. Use **Save and Run** frequently during development.

### Use the Undo Feature

The **Undo** button appears after making changes. Use it to quickly revert mistakes without starting over.

## Real-World Workflow Example

Below is a realistic example workflow that extracts, analyzes, and publishes requirements:

![Workflow Execution Logic](./images/flowchart_with_notes.png)

This workflow demonstrates key patterns in action:

- **Multiple Assistants**: Four specialized assistants working together (confluence_extractor, story_generator, story_categorizer, jira_publisher)
- **Iteration**: Processing multiple pages in a loop to generate user stories
- **Conditional Logic**: Routing to different paths based on story type (Frontend vs Backend)
- **Human-in-the-Loop**: User review and approval checkpoint before creating Jira issues
- **External Integrations**: Extracting from Confluence and creating issues in Jira
- **Parallel Paths**: Processing Frontend and Backend stories simultaneously

Workflows enable you to build sophisticated automation that adapts to your data, involves human decision-making when needed, and integrates with your existing tools.

## Next Steps

Now that you understand the Visual Workflow Editor interface and controls, explore these topics:

- **[Create from Template](./create-workflow-from-template.md)**: Start with pre-built templates and customize them
- **[Sub-workflows](./subworkflows.md)**: Invoke another workflow with an isolated execution context
- **[LLM Model Configuration](./llm-model-name-in-workflow.md)**: Configure AI models for workflow states
- **[Workflow Templates](./workflow-templates.md)**: Browse available templates for common use cases
- **[YAML Configuration Guide](./configuration/introduction.md)**: Deep dive into advanced YAML features
- **[Advanced Features](./configuration/advanced-features.md)**: Learn about templating, interruptions, and complex patterns

:::tip Practice Makes Perfect
Try the [AI Katas workflow series](../ai-katas/index.md) for hands-on practice building workflows with guided challenges.
:::

:::info Video Tutorial
Watch the [complete video walkthrough](https://youtu.be/zacMZpM5MNU?si=dML07SgqFmL56TjQ) to see the Visual Workflow Editor in action with real examples.
:::
